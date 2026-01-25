/*---------------------------------------------------------------------------------------------
 *  Codea by Oxy. Built to be open, shared, and pushed forward together.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import {
	AuthenticationProvider,
	AuthenticationProviderAuthenticationSessionsChangeEvent,
	AuthenticationProviderSessionOptions,
	AuthenticationSession,
	CancellationError,
	Disposable,
	env,
	EventEmitter,
	ExtensionContext,
	Uri
} from 'vscode';
import { v4 as uuid } from 'uuid';
import { UriEventHandler } from './uriEventHandler';
import { Logger } from './logger';

interface OxySession {
	id: string;
	accessToken: string;
	refreshToken?: string;
	account: {
		id: string;
		label: string;
	};
	scopes: string[];
	expiresAt?: number;
}

interface OxyUserInfo {
	id: string;
	username: string;
	email?: string;
	name?: string;
}

const SESSION_SECRET_KEY = 'oxy.sessions';

export class OxyAuthProvider implements AuthenticationProvider, Disposable {
	private readonly _disposables: Disposable[] = [];
	private _sessions: OxySession[] = [];
	private _pendingStates: Map<string, { resolve: (token: string) => void; reject: (error: Error) => void }> = new Map();

	private readonly _onDidChangeSessionsEmitter = new EventEmitter<AuthenticationProviderAuthenticationSessionsChangeEvent>();
	readonly onDidChangeSessions = this._onDidChangeSessionsEmitter.event;

	constructor(
		private readonly _context: ExtensionContext,
		private readonly _logger: Logger,
		private readonly _uriHandler: UriEventHandler,
		private readonly _authUrl: string,
		private readonly _apiUrl: string
	) {
		this._disposables.push(this._onDidChangeSessionsEmitter);
		this._disposables.push(this._uriHandler.event(uri => this._handleUri(uri)));

		// Load sessions from storage
		this._loadSessions();
	}

	dispose(): void {
		this._disposables.forEach(d => d.dispose());
	}

	private async _loadSessions(): Promise<void> {
		try {
			const sessionsJson = await this._context.secrets.get(SESSION_SECRET_KEY);
			if (sessionsJson) {
				this._sessions = JSON.parse(sessionsJson);
				this._logger.info(`Loaded ${this._sessions.length} session(s) from storage`);
			}
		} catch (e) {
			this._logger.error('Failed to load sessions from storage', e);
			this._sessions = [];
		}
	}

	private async _saveSessions(): Promise<void> {
		try {
			await this._context.secrets.store(SESSION_SECRET_KEY, JSON.stringify(this._sessions));
		} catch (e) {
			this._logger.error('Failed to save sessions to storage', e);
		}
	}

	async getSessions(scopes?: readonly string[]): Promise<AuthenticationSession[]> {
		this._logger.info('[getSessions]', scopes ? `[${scopes.join(', ')}]` : '[all]');

		// Validate sessions by checking if tokens are still valid
		const validSessions: OxySession[] = [];
		for (const session of this._sessions) {
			if (await this._validateSession(session)) {
				validSessions.push(session);
			}
		}

		if (validSessions.length !== this._sessions.length) {
			this._sessions = validSessions;
			await this._saveSessions();
		}

		return this._sessions.map(s => this._convertSession(s));
	}

	async createSession(scopes: readonly string[], _options?: AuthenticationProviderSessionOptions): Promise<AuthenticationSession> {
		this._logger.info('[createSession]', `[${scopes.join(', ')}]`);

		try {
			const token = await this._login(scopes);
			const userInfo = await this._getUserInfo(token);

			const session: OxySession = {
				id: uuid(),
				accessToken: token,
				account: {
					id: userInfo.id,
					label: userInfo.username || userInfo.email || 'Oxy User'
				},
				scopes: [...scopes]
			};

			// Check if we already have a session for this account
			const existingIndex = this._sessions.findIndex(s => s.account.id === session.account.id);
			if (existingIndex >= 0) {
				this._sessions[existingIndex] = session;
			} else {
				this._sessions.push(session);
			}

			await this._saveSessions();

			this._onDidChangeSessionsEmitter.fire({
				added: [this._convertSession(session)],
				removed: [],
				changed: []
			});

			this._logger.info('[createSession] Session created for', session.account.label);
			return this._convertSession(session);
		} catch (e) {
			this._logger.error('[createSession] Failed to create session', e);
			throw e;
		}
	}

	async removeSession(sessionId: string): Promise<void> {
		this._logger.info('[removeSession]', sessionId);

		const sessionIndex = this._sessions.findIndex(s => s.id === sessionId);
		if (sessionIndex < 0) {
			this._logger.info('[removeSession] Session not found');
			return;
		}

		const [removed] = this._sessions.splice(sessionIndex, 1);
		await this._saveSessions();

		this._onDidChangeSessionsEmitter.fire({
			added: [],
			removed: [this._convertSession(removed)],
			changed: []
		});

		this._logger.info('[removeSession] Session removed');
	}

	private async _login(scopes: readonly string[]): Promise<string> {
		const state = uuid();
		const callbackUri = await env.asExternalUri(Uri.parse(`${env.uriScheme}://oxy.oxy-authentication`));

		// Create auth session via Oxy API
		const sessionResponse = await fetch(`${this._apiUrl}/auth/session/create`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				client_id: 'codea-studio-code',
				redirect_uri: callbackUri.toString(),
				state,
				scopes: scopes.join(' ')
			})
		});

		if (!sessionResponse.ok) {
			throw new Error(`Failed to create auth session: ${sessionResponse.statusText}`);
		}

		const { sessionToken } = await sessionResponse.json() as { sessionToken: string };

		// Open browser to authorize
		const authUri = Uri.parse(`${this._authUrl}/authorize?token=${sessionToken}&redirect_uri=${encodeURIComponent(callbackUri.toString())}&state=${state}`);

		const opened = await env.openExternal(authUri);
		if (!opened) {
			throw new Error('Failed to open browser for authentication');
		}

		// Wait for callback
		const accessToken = await this._waitForCallback(state, 120000); // 2 minute timeout

		return accessToken;
	}

	private _waitForCallback(state: string, timeoutMs: number): Promise<string> {
		return new Promise((resolve, reject) => {
			const timeout = setTimeout(() => {
				this._pendingStates.delete(state);
				reject(new CancellationError());
			}, timeoutMs);

			this._pendingStates.set(state, {
				resolve: (token: string) => {
					clearTimeout(timeout);
					this._pendingStates.delete(state);
					resolve(token);
				},
				reject: (error: Error) => {
					clearTimeout(timeout);
					this._pendingStates.delete(state);
					reject(error);
				}
			});
		});
	}

	private async _handleUri(uri: Uri): Promise<void> {
		this._logger.info('[handleUri]', uri.toString());

		const query = new URLSearchParams(uri.query);
		const state = query.get('state');
		const accessToken = query.get('access_token');
		const error = query.get('error');

		if (!state) {
			this._logger.error('[handleUri] Missing state parameter');
			return;
		}

		const pending = this._pendingStates.get(state);
		if (!pending) {
			this._logger.error('[handleUri] No pending request for state', state);
			return;
		}

		if (error) {
			pending.reject(new Error(error));
			return;
		}

		if (!accessToken) {
			pending.reject(new Error('Missing access token in callback'));
			return;
		}

		pending.resolve(accessToken);
	}

	private async _getUserInfo(accessToken: string): Promise<OxyUserInfo> {
		const response = await fetch(`${this._apiUrl}/users/me`, {
			headers: {
				'Authorization': `Bearer ${accessToken}`
			}
		});

		if (!response.ok) {
			throw new Error(`Failed to get user info: ${response.statusText}`);
		}

		return await response.json() as OxyUserInfo;
	}

	private async _validateSession(session: OxySession): Promise<boolean> {
		try {
			const response = await fetch(`${this._apiUrl}/users/me`, {
				headers: {
					'Authorization': `Bearer ${session.accessToken}`
				}
			});
			return response.ok;
		} catch {
			return false;
		}
	}

	private _convertSession(session: OxySession): AuthenticationSession {
		return {
			id: session.id,
			accessToken: session.accessToken,
			account: session.account,
			scopes: session.scopes
		};
	}
}
