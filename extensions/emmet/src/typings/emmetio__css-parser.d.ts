/*---------------------------------------------------------------------------------------------
*  Codea by Oxy. Built to be open, shared, and pushed forward together.
*  Licensed under the MIT License. See License.txt in the project root for license information.
*--------------------------------------------------------------------------------------------*/

declare module '@emmetio/css-parser' {
	import { BufferStream, Stylesheet } from 'EmmetNode';
	import { Stylesheet as FlatStylesheet } from 'EmmetFlatNode';

	function parseStylesheet(stream: BufferStream): Stylesheet;
	function parseStylesheet(stream: string): FlatStylesheet;

	export default parseStylesheet;
}

