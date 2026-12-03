

export class ListCoreGatewaysRequest {
    public name?: string;
    public status?: ListCoreGatewaysRequestStatusEnum | string;
    private 'gateway_id'?: string;
    private 'tag_key_exists'?: Array<string>;
    private 'policy_engine'?: boolean;
    private 'tag_key_matches'?: Array<string>;
    private 'tag_value_matches'?: Array<string>;
    private 'tag_match_policy'?: ListCoreGatewaysRequestTagMatchPolicyEnum | string;
    public limit?: number;
    public offset?: number;
    public constructor() { 
    }
    public withName(name: string): ListCoreGatewaysRequest {
        this['name'] = name;
        return this;
    }
    public withStatus(status: ListCoreGatewaysRequestStatusEnum | string): ListCoreGatewaysRequest {
        this['status'] = status;
        return this;
    }
    public withGatewayId(gatewayId: string): ListCoreGatewaysRequest {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withTagKeyExists(tagKeyExists: Array<string>): ListCoreGatewaysRequest {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: Array<string>  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): Array<string> | undefined {
        return this['tag_key_exists'];
    }
    public withPolicyEngine(policyEngine: boolean): ListCoreGatewaysRequest {
        this['policy_engine'] = policyEngine;
        return this;
    }
    public set policyEngine(policyEngine: boolean  | undefined) {
        this['policy_engine'] = policyEngine;
    }
    public get policyEngine(): boolean | undefined {
        return this['policy_engine'];
    }
    public withTagKeyMatches(tagKeyMatches: Array<string>): ListCoreGatewaysRequest {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: Array<string>  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): Array<string> | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: Array<string>): ListCoreGatewaysRequest {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: Array<string>  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): Array<string> | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: ListCoreGatewaysRequestTagMatchPolicyEnum | string): ListCoreGatewaysRequest {
        this['tag_match_policy'] = tagMatchPolicy;
        return this;
    }
    public set tagMatchPolicy(tagMatchPolicy: ListCoreGatewaysRequestTagMatchPolicyEnum | string  | undefined) {
        this['tag_match_policy'] = tagMatchPolicy;
    }
    public get tagMatchPolicy(): ListCoreGatewaysRequestTagMatchPolicyEnum | string | undefined {
        return this['tag_match_policy'];
    }
    public withLimit(limit: number): ListCoreGatewaysRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCoreGatewaysRequest {
        this['offset'] = offset;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreGatewaysRequestStatusEnum {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    CREATING = 'creating',
    DELETING = 'deleting',
    UPDATING = 'updating',
    FAILED = 'failed'
}
/**
    * @export
    * @enum {string}
    */
export enum ListCoreGatewaysRequestTagMatchPolicyEnum {
    ALL = 'ALL',
    ANY = 'ANY'
}
