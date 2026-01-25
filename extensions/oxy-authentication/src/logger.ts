/*---------------------------------------------------------------------------------------------
 *  Codea by Oxy. Built to be open, shared, and pushed forward together.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { LogOutputChannel } from 'vscode';

export class Logger {
	constructor(private readonly _channel: LogOutputChannel) { }

	info(...args: unknown[]): void {
		this._channel.info(args.map(a => String(a)).join(' '));
	}

	warn(...args: unknown[]): void {
		this._channel.warn(args.map(a => String(a)).join(' '));
	}

	error(...args: unknown[]): void {
		this._channel.error(args.map(a => String(a)).join(' '));
	}

	debug(...args: unknown[]): void {
		this._channel.debug(args.map(a => String(a)).join(' '));
	}

	trace(...args: unknown[]): void {
		this._channel.trace(args.map(a => String(a)).join(' '));
	}
}
