/*---------------------------------------------------------------------------------------------
 *  Codea by Oxy. Built to be open, shared, and pushed forward together.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { Disposable, Event, EventEmitter, Uri, UriHandler } from 'vscode';

export class UriEventHandler implements UriHandler, Disposable {
	private readonly _emitter = new EventEmitter<Uri>();

	readonly event: Event<Uri> = this._emitter.event;

	handleUri(uri: Uri): void {
		this._emitter.fire(uri);
	}

	dispose(): void {
		this._emitter.dispose();
	}
}
