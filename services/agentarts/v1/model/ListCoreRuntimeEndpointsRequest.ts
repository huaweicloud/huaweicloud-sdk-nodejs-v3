

export class ListCoreRuntimeEndpointsRequest {
    private 'runtime_id'?: string;
    public offset?: number;
    public limit?: number;
    private 'tag_key_exists'?: string;
    private 'tag_key_matches'?: string;
    private 'tag_value_matches'?: string;
    private 'tag_match_policy'?: ListCoreRuntimeEndpointsRequestTagMatchPolicyEnum | string;
    public constructor(runtimeId?: string) { 
        this['runtime_id'] = runtimeId;
    }
    public withRuntimeId(runtimeId: string): ListCoreRuntimeEndpointsRequest {
        this['runtime_id'] = runtimeId;
        return this;
    }
    public set runtimeId(runtimeId: string  | undefined) {
        this['runtime_id'] = runtimeId;
    }
    public get runtimeId(): string | undefined {
        return this['runtime_id'];
    }
    public withOffset(offset: number): ListCoreRuntimeEndpointsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreRuntimeEndpointsRequest {
        this['limit'] = limit;
        return this;
    }
    public withTagKeyExists(tagKeyExists: string): ListCoreRuntimeEndpointsRequest {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: string  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): string | undefined {
        return this['tag_key_exists'];
    }
    public withTagKeyMatches(tagKeyMatches: string): ListCoreRuntimeEndpointsRequest {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: string  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): string | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: string): ListCoreRuntimeEndpointsRequest {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: string  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): string | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: ListCoreRuntimeEndpointsRequestTagMatchPolicyEnum | string): ListCoreRuntimeEndpointsRequest {
        this['tag_match_policy'] = tagMatchPolicy;
        return this;
    }
    public set tagMatchPolicy(tagMatchPolicy: ListCoreRuntimeEndpointsRequestTagMatchPolicyEnum | string  | undefined) {
        this['tag_match_policy'] = tagMatchPolicy;
    }
    public get tagMatchPolicy(): ListCoreRuntimeEndpointsRequestTagMatchPolicyEnum | string | undefined {
        return this['tag_match_policy'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreRuntimeEndpointsRequestTagMatchPolicyEnum {
    ALL = 'ALL',
    ANY = 'ANY'
}
