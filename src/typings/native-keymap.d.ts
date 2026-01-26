/*---------------------------------------------------------------------------------------------
 *  Codea by Oxy. Built to be open, shared, and pushed forward together.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

// Stub type declarations for native-keymap
// This allows TypeScript compilation to succeed even when the native module isn't available
// (e.g., in web-only build environments)

declare module 'native-keymap' {
	export interface IWindowsKeyboardMapping {
		[key: string]: {
			vkey: string;
			value: string;
			withShift: string;
			withAltGr: string;
			withShiftAltGr: string;
		};
	}

	export interface ILinuxKeyboardMapping {
		[key: string]: {
			value: string;
			withShift: string;
			withAltGr: string;
			withShiftAltGr: string;
		};
	}

	export interface IMacKeyboardMapping {
		[key: string]: {
			value: string;
			valueIsDeadKey: boolean;
			withShift: string;
			withShiftIsDeadKey: boolean;
			withAltGr: string;
			withAltGrIsDeadKey: boolean;
			withShiftAltGr: string;
			withShiftAltGrIsDeadKey: boolean;
		};
	}

	export type IKeyboardMapping = IWindowsKeyboardMapping | ILinuxKeyboardMapping | IMacKeyboardMapping;

	export interface IKeyboardLayoutInfo {
		model: string;
		layout: string;
		variant: string;
		options: string;
		rules: string;
	}

	export function getCurrentKeyboardLayout(): IKeyboardLayoutInfo | null;
	export function getKeyMap(): IKeyboardMapping;
	export function onDidChangeKeyboardLayout(callback: () => void): void;
	export function isISOKeyboard(): boolean | undefined;
}
