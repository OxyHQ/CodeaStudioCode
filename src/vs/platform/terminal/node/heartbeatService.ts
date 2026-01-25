/*---------------------------------------------------------------------------------------------
 *  Codea by Oxy. Built to be open, shared, and pushed forward together.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { Emitter } from '../../../base/common/event.js';
import { Disposable, toDisposable } from '../../../base/common/lifecycle.js';
import { HeartbeatConstants, IHeartbeatService } from '../common/terminal.js';

export class HeartbeatService extends Disposable implements IHeartbeatService {
	private readonly _onBeat = this._register(new Emitter<void>());
	readonly onBeat = this._onBeat.event;

	constructor() {
		super();

		const interval = setInterval(() => {
			this._onBeat.fire();
		}, HeartbeatConstants.BeatInterval);
		this._register(toDisposable(() => clearInterval(interval)));
	}
}
