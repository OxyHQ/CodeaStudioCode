/*---------------------------------------------------------------------------------------------
 *  Codea by Oxy. Built to be open, shared, and pushed forward together.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as vscode from 'vscode';
import { Command } from '../commandManager';
import { MarkdownPreviewManager } from '../preview/previewManager';

export class OpenImageCommand implements Command {
	public readonly id = '_markdown.openImage';

	public constructor(
		private readonly _webviewManager: MarkdownPreviewManager,
	) { }

	public execute(args: { resource: string; imageSource: string }) {
		const source = vscode.Uri.parse(args.resource);
		this._webviewManager.openDocumentLink(args.imageSource, source);
	}
}
