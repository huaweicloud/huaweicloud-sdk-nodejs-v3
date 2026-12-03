

export class ListCoreEnvironmentsRequest {
    public name?: string;
    public description?: string;
    private 'tag_key_exists'?: Array<string>;
    private 'tag_key_matches'?: Array<string>;
    private 'tag_value_matches'?: Array<string>;
    private 'tag_match_policy'?: ListCoreEnvironmentsRequestTagMatchPolicyEnum | string;
    private 'match_type'?: ListCoreEnvironmentsRequestMatchTypeEnum | string;
    public limit?: number;
    public offset?: number;
    public constructor() { 
    }
    public withName(name: string): ListCoreEnvironmentsRequest {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): ListCoreEnvironmentsRequest {
        this['description'] = description;
        return this;
    }
    public withTagKeyExists(tagKeyExists: Array<string>): ListCoreEnvironmentsRequest {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: Array<string>  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): Array<string> | undefined {
        return this['tag_key_exists'];
    }
    public withTagKeyMatches(tagKeyMatches: Array<string>): ListCoreEnvironmentsRequest {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: Array<string>  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): Array<string> | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: Array<string>): ListCoreEnvironmentsRequest {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: Array<string>  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): Array<string> | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: ListCoreEnvironmentsRequestTagMatchPolicyEnum | string): ListCoreEnvironmentsRequest {
        this['tag_match_policy'] = tagMatchPolicy;
        return this;
    }
    public set tagMatchPolicy(tagMatchPolicy: ListCoreEnvironmentsRequestTagMatchPolicyEnum | string  | undefined) {
        this['tag_match_policy'] = tagMatchPolicy;
    }
    public get tagMatchPolicy(): ListCoreEnvironmentsRequestTagMatchPolicyEnum | string | undefined {
        return this['tag_match_policy'];
    }
    public withMatchType(matchType: ListCoreEnvironmentsRequestMatchTypeEnum | string): ListCoreEnvironmentsRequest {
        this['match_type'] = matchType;
        return this;
    }
    public set matchType(matchType: ListCoreEnvironmentsRequestMatchTypeEnum | string  | undefined) {
        this['match_type'] = matchType;
    }
    public get matchType(): ListCoreEnvironmentsRequestMatchTypeEnum | string | undefined {
        return this['match_type'];
    }
    public withLimit(limit: number): ListCoreEnvironmentsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCoreEnvironmentsRequest {
        this['offset'] = offset;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreEnvironmentsRequestTagMatchPolicyEnum {
    ALL = 'ALL',
    ANY = 'ANY'
}
/**
    * @export
    * @enum {string}
    */
export enum ListCoreEnvironmentsRequestMatchTypeEnum {
    EXACT = 'EXACT',
    FUZZY = 'FUZZY'
}
