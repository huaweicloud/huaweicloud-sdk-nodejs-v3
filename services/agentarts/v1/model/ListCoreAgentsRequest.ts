

export class ListCoreAgentsRequest {
    public name?: string;
    public description?: string;
    private 'tag_key_exists'?: Array<string>;
    private 'tag_key_matches'?: Array<string>;
    private 'tag_value_matches'?: Array<string>;
    private 'tag_match_policy'?: ListCoreAgentsRequestTagMatchPolicyEnum | string;
    private 'match_type'?: ListCoreAgentsRequestMatchTypeEnum | string;
    public limit?: number;
    public offset?: number;
    public constructor() { 
    }
    public withName(name: string): ListCoreAgentsRequest {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): ListCoreAgentsRequest {
        this['description'] = description;
        return this;
    }
    public withTagKeyExists(tagKeyExists: Array<string>): ListCoreAgentsRequest {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: Array<string>  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): Array<string> | undefined {
        return this['tag_key_exists'];
    }
    public withTagKeyMatches(tagKeyMatches: Array<string>): ListCoreAgentsRequest {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: Array<string>  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): Array<string> | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: Array<string>): ListCoreAgentsRequest {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: Array<string>  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): Array<string> | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: ListCoreAgentsRequestTagMatchPolicyEnum | string): ListCoreAgentsRequest {
        this['tag_match_policy'] = tagMatchPolicy;
        return this;
    }
    public set tagMatchPolicy(tagMatchPolicy: ListCoreAgentsRequestTagMatchPolicyEnum | string  | undefined) {
        this['tag_match_policy'] = tagMatchPolicy;
    }
    public get tagMatchPolicy(): ListCoreAgentsRequestTagMatchPolicyEnum | string | undefined {
        return this['tag_match_policy'];
    }
    public withMatchType(matchType: ListCoreAgentsRequestMatchTypeEnum | string): ListCoreAgentsRequest {
        this['match_type'] = matchType;
        return this;
    }
    public set matchType(matchType: ListCoreAgentsRequestMatchTypeEnum | string  | undefined) {
        this['match_type'] = matchType;
    }
    public get matchType(): ListCoreAgentsRequestMatchTypeEnum | string | undefined {
        return this['match_type'];
    }
    public withLimit(limit: number): ListCoreAgentsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCoreAgentsRequest {
        this['offset'] = offset;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreAgentsRequestTagMatchPolicyEnum {
    ALL = 'ALL',
    ANY = 'ANY'
}
/**
    * @export
    * @enum {string}
    */
export enum ListCoreAgentsRequestMatchTypeEnum {
    EXACT = 'EXACT',
    FUZZY = 'FUZZY'
}
