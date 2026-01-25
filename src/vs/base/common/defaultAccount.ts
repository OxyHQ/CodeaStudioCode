/*---------------------------------------------------------------------------------------------
 *  Codea by Oxy. Built to be open, shared, and pushed forward together.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

export interface IQuotaSnapshotData {
	readonly entitlement: number;
	readonly overage_count: number;
	readonly overage_permitted: boolean;
	readonly percent_remaining: number;
	readonly remaining: number;
	readonly unlimited: boolean;
}

export interface ILegacyQuotaSnapshotData {
	readonly limited_user_quotas?: {
		readonly chat: number;
		readonly completions: number;
	};
	readonly monthly_quotas?: {
		readonly chat: number;
		readonly completions: number;
	};
}

export interface IEntitlementsData extends ILegacyQuotaSnapshotData {
	readonly access_type_sku?: string;
	readonly assigned_date?: string;
	readonly can_signup_for_limited?: boolean;
	readonly copilot_plan?: string;
	readonly organization_login_list?: string[];
	readonly analytics_tracking_id?: string;
	readonly limited_user_reset_date?: string; 	// for Copilot Free
	readonly quota_reset_date?: string; 		// for all other Copilot SKUs
	readonly quota_reset_date_utc?: string; 	// for all other Copilot SKUs (includes time)
	readonly quota_snapshots?: {
		chat?: IQuotaSnapshotData;
		completions?: IQuotaSnapshotData;
		premium_interactions?: IQuotaSnapshotData;
	};
	// Alia-specific entitlement fields
	readonly alia_plan?: string;				// Alia plan type (pro, pro_plus, business, enterprise)
	readonly plan?: string;						// Generic plan field
	readonly sku?: string;						// Generic SKU field
	readonly has_access?: boolean;				// Whether user has active access
	readonly active?: boolean;					// Whether subscription is active
}

export interface IPolicyData {
	readonly mcp?: boolean;
	readonly chat_preview_features_enabled?: boolean;
	readonly chat_agent_enabled?: boolean;
	readonly mcpRegistryUrl?: string;
	readonly mcpAccess?: 'allow_all' | 'registry_only';
}

export interface IDefaultAccountAuthenticationProvider {
	readonly id: string;
	readonly name: string;
	readonly enterprise: boolean;
}

export interface IDefaultAccount {
	readonly authenticationProvider: IDefaultAccountAuthenticationProvider;
	readonly sessionId: string;
	readonly enterprise: boolean;
	readonly entitlementsData?: IEntitlementsData | null;
	readonly policyData?: IPolicyData;
}
