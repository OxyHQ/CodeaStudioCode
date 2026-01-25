/*---------------------------------------------------------------------------------------------
 *  Codea by Oxy. Built to be open, shared, and pushed forward together.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { refineServiceDecorator } from '../../../../platform/instantiation/common/instantiation.js';
import { Event } from '../../../../base/common/event.js';
import { Color } from '../../../../base/common/color.js';
import { IColorTheme, IThemeService, IFileIconTheme, IProductIconTheme } from '../../../../platform/theme/common/themeService.js';
import { ConfigurationTarget } from '../../../../platform/configuration/common/configuration.js';
import { isBoolean, isString } from '../../../../base/common/types.js';
import { IconContribution, IconDefinition } from '../../../../platform/theme/common/iconRegistry.js';
import { ColorScheme, ThemeTypeSelector } from '../../../../platform/theme/common/theme.js';

export const IWorkbenchThemeService = refineServiceDecorator<IThemeService, IWorkbenchThemeService>(IThemeService);

export const THEME_SCOPE_OPEN_PAREN = '[';
export const THEME_SCOPE_CLOSE_PAREN = ']';
export const THEME_SCOPE_WILDCARD = '*';

export const themeScopeRegex = /\[(.+?)\]/g;

export enum ThemeSettings {
	COLOR_THEME = 'workbench.colorTheme',
	FILE_ICON_THEME = 'workbench.iconTheme',
	PRODUCT_ICON_THEME = 'workbench.productIconTheme',
	COLOR_CUSTOMIZATIONS = 'workbench.colorCustomizations',
	TOKEN_COLOR_CUSTOMIZATIONS = 'editor.tokenColorCustomizations',
	SEMANTIC_TOKEN_COLOR_CUSTOMIZATIONS = 'editor.semanticTokenColorCustomizations',

	PREFERRED_DARK_THEME = 'workbench.preferredDarkColorTheme',
	PREFERRED_LIGHT_THEME = 'workbench.preferredLightColorTheme',
	PREFERRED_HC_DARK_THEME = 'workbench.preferredHighContrastColorTheme', /* id kept for compatibility reasons */
	PREFERRED_HC_LIGHT_THEME = 'workbench.preferredHighContrastLightColorTheme',
	DETECT_COLOR_SCHEME = 'window.autoDetectColorScheme',
	DETECT_HC = 'window.autoDetectHighContrast',

	SYSTEM_COLOR_THEME = 'window.systemColorTheme'
}

export enum ThemeSettingDefaults {
	COLOR_THEME_DARK = 'Codea Studio Dark',
	COLOR_THEME_LIGHT = 'Codea Studio Light',
	COLOR_THEME_HC_DARK = 'Default High Contrast',
	COLOR_THEME_HC_LIGHT = 'Default High Contrast Light',

	COLOR_THEME_DARK_OLD = 'Default Dark+',
	COLOR_THEME_LIGHT_OLD = 'Default Light+',

	FILE_ICON_THEME = 'vs-seti',
	PRODUCT_ICON_THEME = 'Default',
}

export const COLOR_THEME_DARK_INITIAL_COLORS = {
	'actionBar.toggledBackground': '#383a49',
	'activityBar.activeBorder': '#D4A72C',
	'activityBar.background': '#1A1B24',
	'activityBar.border': '#2A2B38',
	'activityBar.foreground': '#FAFAFC',
	'activityBar.inactiveForeground': '#787A8E',
	'activityBarBadge.background': '#D4A72C',
	'activityBarBadge.foreground': '#1A1B24',
	'badge.background': '#5A5B6E',
	'badge.foreground': '#FAFAFC',
	'button.background': '#D4A72C',
	'button.border': '#FFFFFF1A',
	'button.foreground': '#1A1B24',
	'button.hoverBackground': '#C49A28',
	'button.secondaryBackground': '#2A2B38',
	'button.secondaryForeground': '#CCCCCC',
	'button.secondaryHoverBackground': '#3A3B48',
	'chat.slashCommandBackground': '#D4A72C33',
	'chat.slashCommandForeground': '#D4A72C',
	'chat.editedFileForeground': '#D4A72C',
	'checkbox.background': '#2A2B38',
	'checkbox.border': '#3A3B48',
	'debugToolBar.background': '#1A1B24',
	'descriptionForeground': '#9D9DAE',
	'dropdown.background': '#2A2B38',
	'dropdown.border': '#3A3B48',
	'dropdown.foreground': '#CCCCCC',
	'dropdown.listBackground': '#1E1F28',
	'editor.background': '#1E1F28',
	'editor.findMatchBackground': '#D4A72C66',
	'editor.foreground': '#CCCCCC',
	'editor.inactiveSelectionBackground': '#3A3D41',
	'editor.selectionHighlightBackground': '#D4A72C26',
	'editorGroup.border': '#FFFFFF17',
	'editorGroupHeader.tabsBackground': '#1A1B24',
	'editorGroupHeader.tabsBorder': '#2A2B38',
	'editorGutter.addedBackground': '#2EA043',
	'editorGutter.deletedBackground': '#E85858',
	'editorGutter.modifiedBackground': '#D4A72C',
	'editorIndentGuide.activeBackground1': '#707070',
	'editorIndentGuide.background1': '#404040',
	'editorLineNumber.activeForeground': '#CCCCCC',
	'editorLineNumber.foreground': '#5A5B6E',
	'editorOverviewRuler.border': '#010409',
	'editorWidget.background': '#222230',
	'errorForeground': '#E85858',
	'focusBorder': '#D4A72C',
	'foreground': '#CCCCCC',
	'icon.foreground': '#CCCCCC',
	'input.background': '#2A2B38',
	'input.border': '#3A3B48',
	'input.foreground': '#CCCCCC',
	'input.placeholderForeground': '#787A8E',
	'inputOption.activeBackground': '#D4A72C44',
	'inputOption.activeBorder': '#D4A72C',
	'keybindingLabel.foreground': '#CCCCCC',
	'list.activeSelectionIconForeground': '#FFF',
	'list.dropBackground': '#383B3D',
	'menu.background': '#1E1F28',
	'menu.border': '#3A3B48',
	'menu.foreground': '#CCCCCC',
	'menu.selectionBackground': '#D4A72C',
	'menu.separatorBackground': '#3A3B48',
	'notificationCenterHeader.background': '#1E1F28',
	'notificationCenterHeader.foreground': '#CCCCCC',
	'notifications.background': '#1E1F28',
	'notifications.border': '#2A2B38',
	'notifications.foreground': '#CCCCCC',
	'panel.background': '#1A1B24',
	'panel.border': '#2A2B38',
	'panelInput.border': '#2A2B38',
	'panelTitle.activeBorder': '#D4A72C',
	'panelTitle.activeForeground': '#CCCCCC',
	'panelTitle.inactiveForeground': '#9D9DAE',
	'peekViewEditor.background': '#1E1F28',
	'peekViewEditor.matchHighlightBackground': '#D4A72C44',
	'peekViewResult.background': '#1E1F28',
	'peekViewResult.matchHighlightBackground': '#D4A72C44',
	'pickerGroup.border': '#3A3B48',
	'ports.iconRunningProcessForeground': '#369432',
	'progressBar.background': '#D4A72C',
	'quickInput.background': '#222230',
	'quickInput.foreground': '#CCCCCC',
	'settings.dropdownBackground': '#2A2B38',
	'settings.dropdownBorder': '#3A3B48',
	'settings.headerForeground': '#FFFFFF',
	'settings.modifiedItemIndicator': '#D4A72C66',
	'sideBar.background': '#1A1B24',
	'sideBar.border': '#2A2B38',
	'sideBar.foreground': '#CCCCCC',
	'sideBarSectionHeader.background': '#1A1B24',
	'sideBarSectionHeader.border': '#2A2B38',
	'sideBarSectionHeader.foreground': '#CCCCCC',
	'sideBarTitle.foreground': '#CCCCCC',
	'statusBar.background': '#1A1B24',
	'statusBar.border': '#2A2B38',
	'statusBar.debuggingBackground': '#D4A72C',
	'statusBar.debuggingForeground': '#1A1B24',
	'statusBar.focusBorder': '#D4A72C',
	'statusBar.foreground': '#CCCCCC',
	'statusBar.noFolderBackground': '#1E1F28',
	'statusBarItem.focusBorder': '#D4A72C',
	'statusBarItem.prominentBackground': '#5A5B6E44',
	'statusBarItem.remoteBackground': '#D4A72C',
	'statusBarItem.remoteForeground': '#1A1B24',
	'tab.activeBackground': '#1E1F28',
	'tab.activeBorder': '#1E1F28',
	'tab.activeBorderTop': '#D4A72C',
	'tab.activeForeground': '#FFFFFF',
	'tab.border': '#2A2B38',
	'tab.hoverBackground': '#1E1F28',
	'tab.inactiveBackground': '#1A1B24',
	'tab.inactiveForeground': '#9D9DAE',
	'tab.lastPinnedBorder': '#ccc3',
	'tab.selectedBackground': '#222230',
	'tab.selectedBorderTop': '#D4A72C',
	'tab.selectedForeground': '#ffffffa0',
	'tab.unfocusedActiveBorder': '#1E1F28',
	'tab.unfocusedActiveBorderTop': '#2A2B38',
	'tab.unfocusedHoverBackground': '#1E1F28',
	'terminal.foreground': '#CCCCCC',
	'terminal.inactiveSelectionBackground': '#3A3D41',
	'terminal.tab.activeBorder': '#D4A72C',
	'textBlockQuote.background': '#2A2B38',
	'textBlockQuote.border': '#5A5B6E',
	'textCodeBlock.background': '#2A2B38',
	'textLink.activeForeground': '#E6BE4D',
	'textLink.foreground': '#D4A72C',
	'textPreformat.background': '#3A3B48',
	'textPreformat.foreground': '#D0D0D0',
	'textSeparator.foreground': '#21262D',
	'titleBar.activeBackground': '#1A1B24',
	'titleBar.activeForeground': '#CCCCCC',
	'titleBar.border': '#2A2B38',
	'titleBar.inactiveBackground': '#1E1F28',
	'titleBar.inactiveForeground': '#9D9DAE',
	'welcomePage.progress.foreground': '#D4A72C',
	'welcomePage.tileBackground': '#2A2B38',
	'widget.border': '#2A2B38'
};

export const COLOR_THEME_LIGHT_INITIAL_COLORS = {
	'actionBar.toggledBackground': '#dddddd',
	'activityBar.activeBorder': '#C49A28',
	'activityBar.background': '#FAFAFA',
	'activityBar.border': '#E5E5E5',
	'activityBar.foreground': '#1E1F28',
	'activityBar.inactiveForeground': '#616161',
	'activityBarBadge.background': '#C49A28',
	'activityBarBadge.foreground': '#FFFFFF',
	'badge.background': '#CCCCCC',
	'badge.foreground': '#3B3B3B',
	'button.background': '#C49A28',
	'button.border': '#0000001a',
	'button.foreground': '#FFFFFF',
	'button.hoverBackground': '#B38D24',
	'button.secondaryBackground': '#E5E5E5',
	'button.secondaryForeground': '#3B3B3B',
	'button.secondaryHoverBackground': '#CCCCCC',
	'chat.slashCommandBackground': '#C49A2833',
	'chat.slashCommandForeground': '#8B6914',
	'chat.editedFileForeground': '#8B6914',
	'checkbox.background': '#FAFAFA',
	'checkbox.border': '#CECECE',
	'descriptionForeground': '#3B3B3B',
	'diffEditor.unchangedRegionBackground': '#FAFAFA',
	'dropdown.background': '#FFFFFF',
	'dropdown.border': '#CECECE',
	'dropdown.foreground': '#3B3B3B',
	'dropdown.listBackground': '#FFFFFF',
	'editor.background': '#FFFFFF',
	'editor.foreground': '#3B3B3B',
	'editor.inactiveSelectionBackground': '#FDF6E3',
	'editor.selectionHighlightBackground': '#C49A2844',
	'editorGroup.border': '#E5E5E5',
	'editorGroupHeader.tabsBackground': '#FAFAFA',
	'editorGroupHeader.tabsBorder': '#E5E5E5',
	'editorGutter.addedBackground': '#2EA043',
	'editorGutter.deletedBackground': '#F85149',
	'editorGutter.modifiedBackground': '#C49A28',
	'editorIndentGuide.activeBackground1': '#939393',
	'editorIndentGuide.background1': '#D3D3D3',
	'editorLineNumber.activeForeground': '#8B6914',
	'editorLineNumber.foreground': '#6E7681',
	'editorOverviewRuler.border': '#E5E5E5',
	'editorSuggestWidget.background': '#FAFAFA',
	'editorWidget.background': '#FAFAFA',
	'errorForeground': '#F85149',
	'focusBorder': '#C49A28',
	'foreground': '#3B3B3B',
	'icon.foreground': '#3B3B3B',
	'input.background': '#FFFFFF',
	'input.border': '#CECECE',
	'input.foreground': '#3B3B3B',
	'input.placeholderForeground': '#767676',
	'inputOption.activeBackground': '#FDF6E3',
	'inputOption.activeBorder': '#C49A28',
	'inputOption.activeForeground': '#000000',
	'keybindingLabel.foreground': '#3B3B3B',
	'list.activeSelectionBackground': '#C49A2833',
	'list.activeSelectionForeground': '#000000',
	'list.activeSelectionIconForeground': '#000000',
	'list.focusAndSelectionOutline': '#C49A28',
	'list.hoverBackground': '#F2F2F2',
	'menu.border': '#CECECE',
	'menu.selectionBackground': '#C49A28',
	'menu.selectionForeground': '#ffffff',
	'notebook.cellBorderColor': '#E5E5E5',
	'notebook.selectedCellBackground': '#FDF6E350',
	'notificationCenterHeader.background': '#FFFFFF',
	'notificationCenterHeader.foreground': '#3B3B3B',
	'notifications.background': '#FFFFFF',
	'notifications.border': '#E5E5E5',
	'notifications.foreground': '#3B3B3B',
	'panel.background': '#FAFAFA',
	'panel.border': '#E5E5E5',
	'panelInput.border': '#E5E5E5',
	'panelTitle.activeBorder': '#C49A28',
	'panelTitle.activeForeground': '#3B3B3B',
	'panelTitle.inactiveForeground': '#3B3B3B',
	'peekViewEditor.matchHighlightBackground': '#C49A2866',
	'peekViewResult.background': '#FFFFFF',
	'peekViewResult.matchHighlightBackground': '#C49A2866',
	'pickerGroup.border': '#E5E5E5',
	'pickerGroup.foreground': '#8B949E',
	'ports.iconRunningProcessForeground': '#369432',
	'progressBar.background': '#C49A28',
	'quickInput.background': '#FAFAFA',
	'quickInput.foreground': '#3B3B3B',
	'searchEditor.textInputBorder': '#CECECE',
	'settings.dropdownBackground': '#FFFFFF',
	'settings.dropdownBorder': '#CECECE',
	'settings.headerForeground': '#1F1F1F',
	'settings.modifiedItemIndicator': '#C49A2866',
	'settings.numberInputBorder': '#CECECE',
	'settings.textInputBorder': '#CECECE',
	'sideBar.background': '#FAFAFA',
	'sideBar.border': '#E5E5E5',
	'sideBar.foreground': '#3B3B3B',
	'sideBarSectionHeader.background': '#FAFAFA',
	'sideBarSectionHeader.border': '#E5E5E5',
	'sideBarSectionHeader.foreground': '#3B3B3B',
	'sideBarTitle.foreground': '#3B3B3B',
	'statusBar.background': '#FAFAFA',
	'statusBar.border': '#E5E5E5',
	'statusBar.debuggingBackground': '#C49A28',
	'statusBar.debuggingForeground': '#FFFFFF',
	'statusBar.focusBorder': '#C49A28',
	'statusBar.foreground': '#3B3B3B',
	'statusBar.noFolderBackground': '#FAFAFA',
	'statusBarItem.compactHoverBackground': '#CCCCCC',
	'statusBarItem.errorBackground': '#C72E0F',
	'statusBarItem.focusBorder': '#C49A28',
	'statusBarItem.hoverBackground': '#B8B8B850',
	'statusBarItem.prominentBackground': '#6E768166',
	'statusBarItem.remoteBackground': '#C49A28',
	'statusBarItem.remoteForeground': '#FFFFFF',
	'tab.activeBackground': '#FFFFFF',
	'tab.activeBorder': '#FAFAFA',
	'tab.activeBorderTop': '#C49A28',
	'tab.activeForeground': '#3B3B3B',
	'tab.border': '#E5E5E5',
	'tab.hoverBackground': '#FFFFFF',
	'tab.inactiveBackground': '#FAFAFA',
	'tab.inactiveForeground': '#868686',
	'tab.lastPinnedBorder': '#D4D4D4',
	'tab.selectedBackground': '#ffffffa5',
	'tab.selectedBorderTop': '#C49A28',
	'tab.selectedForeground': '#333333b3',
	'tab.unfocusedActiveBorder': '#FAFAFA',
	'tab.unfocusedActiveBorderTop': '#E5E5E5',
	'tab.unfocusedHoverBackground': '#FAFAFA',
	'terminal.foreground': '#3B3B3B',
	'terminal.inactiveSelectionBackground': '#FDF6E3',
	'terminal.tab.activeBorder': '#C49A28',
	'terminalCursor.foreground': '#C49A28',
	'textBlockQuote.background': '#FAFAFA',
	'textBlockQuote.border': '#E5E5E5',
	'textCodeBlock.background': '#FAFAFA',
	'textLink.activeForeground': '#C49A28',
	'textLink.foreground': '#8B6914',
	'textPreformat.background': '#0000001F',
	'textPreformat.foreground': '#3B3B3B',
	'textSeparator.foreground': '#21262D',
	'titleBar.activeBackground': '#FAFAFA',
	'titleBar.activeForeground': '#1E1E1E',
	'titleBar.border': '#E5E5E5',
	'titleBar.inactiveBackground': '#FAFAFA',
	'titleBar.inactiveForeground': '#8B949E',
	'welcomePage.tileBackground': '#F3F3F3',
	'welcomePage.progress.foreground': '#C49A28',
	'widget.border': '#E5E5E5'
};

export interface IWorkbenchTheme {
	readonly id: string;
	readonly label: string;
	readonly extensionData?: ExtensionData;
	readonly description?: string;
	readonly settingsId: string | null;
}

export interface IWorkbenchColorTheme extends IWorkbenchTheme, IColorTheme {
	readonly settingsId: string;
	readonly tokenColors: ITextMateThemingRule[];
}

export interface IColorMap {
	[id: string]: Color;
}

export interface IWorkbenchFileIconTheme extends IWorkbenchTheme, IFileIconTheme {
}

export interface IWorkbenchProductIconTheme extends IWorkbenchTheme, IProductIconTheme {
	readonly settingsId: string;

	getIcon(icon: IconContribution): IconDefinition | undefined;
}

export type ThemeSettingTarget = ConfigurationTarget | undefined | 'auto' | 'preview';


export interface IWorkbenchThemeService extends IThemeService {
	readonly _serviceBrand: undefined;
	setColorTheme(themeId: string | undefined | IWorkbenchColorTheme, settingsTarget: ThemeSettingTarget): Promise<IWorkbenchColorTheme | null>;
	getColorTheme(): IWorkbenchColorTheme;
	getColorThemes(): Promise<IWorkbenchColorTheme[]>;
	getMarketplaceColorThemes(publisher: string, name: string, version: string): Promise<IWorkbenchColorTheme[]>;
	readonly onDidColorThemeChange: Event<IWorkbenchColorTheme>;

	getPreferredColorScheme(): ColorScheme | undefined;

	setFileIconTheme(iconThemeId: string | undefined | IWorkbenchFileIconTheme, settingsTarget: ThemeSettingTarget): Promise<IWorkbenchFileIconTheme>;
	getFileIconTheme(): IWorkbenchFileIconTheme;
	getFileIconThemes(): Promise<IWorkbenchFileIconTheme[]>;
	getMarketplaceFileIconThemes(publisher: string, name: string, version: string): Promise<IWorkbenchFileIconTheme[]>;
	readonly onDidFileIconThemeChange: Event<IWorkbenchFileIconTheme>;

	setProductIconTheme(iconThemeId: string | undefined | IWorkbenchProductIconTheme, settingsTarget: ThemeSettingTarget): Promise<IWorkbenchProductIconTheme>;
	getProductIconTheme(): IWorkbenchProductIconTheme;
	getProductIconThemes(): Promise<IWorkbenchProductIconTheme[]>;
	getMarketplaceProductIconThemes(publisher: string, name: string, version: string): Promise<IWorkbenchProductIconTheme[]>;
	readonly onDidProductIconThemeChange: Event<IWorkbenchProductIconTheme>;
}

export interface IThemeScopedColorCustomizations {
	[colorId: string]: string;
}

export interface IColorCustomizations {
	[colorIdOrThemeScope: string]: IThemeScopedColorCustomizations | string;
}

export interface IThemeScopedTokenColorCustomizations {
	[groupId: string]: ITextMateThemingRule[] | ITokenColorizationSetting | boolean | string | undefined;
	comments?: string | ITokenColorizationSetting;
	strings?: string | ITokenColorizationSetting;
	numbers?: string | ITokenColorizationSetting;
	keywords?: string | ITokenColorizationSetting;
	types?: string | ITokenColorizationSetting;
	functions?: string | ITokenColorizationSetting;
	variables?: string | ITokenColorizationSetting;
	textMateRules?: ITextMateThemingRule[];
	semanticHighlighting?: boolean; // deprecated, use ISemanticTokenColorCustomizations.enabled instead
}

export interface ITokenColorCustomizations {
	[groupIdOrThemeScope: string]: IThemeScopedTokenColorCustomizations | ITextMateThemingRule[] | ITokenColorizationSetting | boolean | string | undefined;
	comments?: string | ITokenColorizationSetting;
	strings?: string | ITokenColorizationSetting;
	numbers?: string | ITokenColorizationSetting;
	keywords?: string | ITokenColorizationSetting;
	types?: string | ITokenColorizationSetting;
	functions?: string | ITokenColorizationSetting;
	variables?: string | ITokenColorizationSetting;
	textMateRules?: ITextMateThemingRule[];
	semanticHighlighting?: boolean; // deprecated, use ISemanticTokenColorCustomizations.enabled instead
}

export interface IThemeScopedSemanticTokenColorCustomizations {
	[styleRule: string]: ISemanticTokenRules | boolean | undefined;
	enabled?: boolean;
	rules?: ISemanticTokenRules;
}

export interface ISemanticTokenColorCustomizations {
	[styleRuleOrThemeScope: string]: IThemeScopedSemanticTokenColorCustomizations | ISemanticTokenRules | boolean | undefined;
	enabled?: boolean;
	rules?: ISemanticTokenRules;
}

export interface IThemeScopedExperimentalSemanticTokenColorCustomizations {
	[themeScope: string]: ISemanticTokenRules | undefined;
}

export interface IExperimentalSemanticTokenColorCustomizations {
	[styleRuleOrThemeScope: string]: IThemeScopedExperimentalSemanticTokenColorCustomizations | ISemanticTokenRules | undefined;
}

export type IThemeScopedCustomizations =
	IThemeScopedColorCustomizations
	| IThemeScopedTokenColorCustomizations
	| IThemeScopedExperimentalSemanticTokenColorCustomizations
	| IThemeScopedSemanticTokenColorCustomizations;

export type IThemeScopableCustomizations =
	IColorCustomizations
	| ITokenColorCustomizations
	| IExperimentalSemanticTokenColorCustomizations
	| ISemanticTokenColorCustomizations;

export interface ISemanticTokenRules {
	[selector: string]: string | ISemanticTokenColorizationSetting | undefined;
}

export interface ITextMateThemingRule {
	name?: string;
	scope?: string | string[];
	settings: ITokenColorizationSetting;
}

export interface ITokenColorizationSetting {
	foreground?: string;
	background?: string;
	fontStyle?: string; /* [italic|bold|underline|strikethrough] */
	fontFamily?: string;
	fontSize?: number;
	lineHeight?: number;
}

export interface ISemanticTokenColorizationSetting {
	foreground?: string;
	fontStyle?: string; /* [italic|bold|underline|strikethrough] */
	bold?: boolean;
	underline?: boolean;
	strikethrough?: boolean;
	italic?: boolean;
}

export interface ExtensionData {
	extensionId: string;
	extensionPublisher: string;
	extensionName: string;
	extensionIsBuiltin: boolean;
}

export namespace ExtensionData {
	export function toJSONObject(d: ExtensionData | undefined): any {
		return d && { _extensionId: d.extensionId, _extensionIsBuiltin: d.extensionIsBuiltin, _extensionName: d.extensionName, _extensionPublisher: d.extensionPublisher };
	}
	export function fromJSONObject(o: any): ExtensionData | undefined {
		if (o && isString(o._extensionId) && isBoolean(o._extensionIsBuiltin) && isString(o._extensionName) && isString(o._extensionPublisher)) {
			return { extensionId: o._extensionId, extensionIsBuiltin: o._extensionIsBuiltin, extensionName: o._extensionName, extensionPublisher: o._extensionPublisher };
		}
		return undefined;
	}
	export function fromName(publisher: string, name: string, isBuiltin = false): ExtensionData {
		return { extensionPublisher: publisher, extensionId: `${publisher}.${name}`, extensionName: name, extensionIsBuiltin: isBuiltin };
	}
}

export interface IThemeExtensionPoint {
	id: string;
	label?: string;
	description?: string;
	path: string;
	uiTheme?: ThemeTypeSelector;
	_watch: boolean; // unsupported options to watch location
}
