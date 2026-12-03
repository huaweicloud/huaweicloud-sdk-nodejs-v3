

export class ListCoreRuntimesRequest {
    private 'runtime_ids'?: string;
    public name?: string;
    public offset?: number;
    public limit?: number;
    private 'tag_key_exists'?: Array<string>;
    private 'tag_key_matches'?: Array<string>;
    private 'tag_value_matches'?: Array<string>;
    private 'tag_match_policy'?: ListCoreRuntimesRequestTagMatchPolicyEnum | string;
    private 'match_type'?: ListCoreRuntimesRequestMatchTypeEnum | string;
    public constructor() { 
    }
    public withRuntimeIds(runtimeIds: string): ListCoreRuntimesRequest {
        this['runtime_ids'] = runtimeIds;
        return this;
    }
    public set runtimeIds(runtimeIds: string  | undefined) {
        this['runtime_ids'] = runtimeIds;
    }
    public get runtimeIds(): string | undefined {
        return this['runtime_ids'];
    }
    public withName(name: string): ListCoreRuntimesRequest {
        this['name'] = name;
        return this;
    }
    public withOffset(offset: number): ListCoreRuntimesRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreRuntimesRequest {
        this['limit'] = limit;
        return this;
    }
    public withTagKeyExists(tagKeyExists: Array<string>): ListCoreRuntimesRequest {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: Array<string>  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): Array<string> | undefined {
        return this['tag_key_exists'];
    }
    public withTagKeyMatches(tagKeyMatches: Array<string>): ListCoreRuntimesRequest {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: Array<string>  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): Array<string> | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: Array<string>): ListCoreRuntimesRequest {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: Array<string>  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): Array<string> | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: ListCoreRuntimesRequestTagMatchPolicyEnum | string): ListCoreRuntimesRequest {
        this['tag_match_policy'] = tagMatchPolicy;
        return this;
    }
    public set tagMatchPolicy(tagMatchPolicy: ListCoreRuntimesRequestTagMatchPolicyEnum | string  | undefined) {
        this['tag_match_policy'] = tagMatchPolicy;
    }
    public get tagMatchPolicy(): ListCoreRuntimesRequestTagMatchPolicyEnum | string | undefined {
        return this['tag_match_policy'];
    }
    public withMatchType(matchType: ListCoreRuntimesRequestMatchTypeEnum | string): ListCoreRuntimesRequest {
        this['match_type'] = matchType;
        return this;
    }
    public set matchType(matchType: ListCoreRuntimesRequestMatchTypeEnum | string  | undefined) {
        this['match_type'] = matchType;
    }
    public get matchType(): ListCoreRuntimesRequestMatchTypeEnum | string | undefined {
        return this['match_type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreRuntimesRequestTagMatchPolicyEnum {
    ALL = 'ALL',
    ANY = 'ANY'
}
/**
    * @export
    * @enum {string}
    */
export enum ListCoreRuntimesRequestMatchTypeEnum {
    EXACT = 'EXACT',
    FUZZY = 'FUZZY'
}
