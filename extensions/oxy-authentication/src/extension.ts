/*---------------------------------------------------------------------------------------------
 *  Codea by Oxy. Built to be open, shared, and pushed forward together.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { authentication, commands, ConfigurationChangeEvent, ExtensionContext, l10n, window, workspace } from 'vscode';
import { OxyAuthProvider } from './authProvider';
import { UriEventHandler } from './uriEventHandler';
import { Logger } from './logger';

export async function activate(context: ExtensionContext) {
	const logger = new Logger(window.createOutputChannel(l10n.t('Oxy Authentication'), { log: true }));

	const uriHandler = new UriEventHandler();
	context.subscriptions.push(uriHandler);

	const config = workspace.getConfiguration('oxy-authentication');
	const authUrl = config.get<string>('authUrl') || 'https://auth.oxy.so';
	const apiUrl = config.get<string>('apiUrl') || 'https://api.oxy.so';

	const authProvider = new OxyAuthProvider(context, logger, uriHandler, authUrl, apiUrl);

	context.subscriptions.push(authentication.registerAuthenticationProvider(
		'oxy',
		'Oxy',
		authProvider,
		{
			supportsMultipleAccounts: true
		}
	));

	// Listen for configuration changes
	context.subscriptions.push(workspace.onDidChangeConfiguration(async (e: ConfigurationChangeEvent) => {
		if (e.affectsConfiguration('oxy-authentication')) {
			const reload = l10n.t('Reload');
			const result = await window.showInformationMessage(
				'Reload required',
				{
					modal: true,
					detail: l10n.t('Oxy Authentication configuration has been changed.'),
				},
				reload
			);

			if (result === reload) {
				commands.executeCommand('workbench.action.reloadWindow');
			}
		}
	}));

	logger.info('Oxy Authentication extension activated');
}

export function deactivate() {
	// Cleanup handled by disposables
}
