/*---------------------------------------------------------------------------------------------
 *  Codea by Oxy. Built to be open, shared, and pushed forward together.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

export function createTimeoutPromise<T>(timeout: number, defaultValue: T): Promise<T> {
	return new Promise(resolve => setTimeout(() => resolve(defaultValue), timeout));
}
