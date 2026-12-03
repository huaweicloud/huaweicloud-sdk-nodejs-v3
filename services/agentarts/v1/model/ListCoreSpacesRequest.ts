

export class ListCoreSpacesRequest {
    public limit?: number;
    public offset?: number;
    private 'tag_key_exists'?: Array<string>;
    private 'tag_key_matches'?: Array<string>;
    private 'tag_value_matches'?: Array<string>;
    private 'tag_match_policy'?: ListCoreSpacesRequestTagMatchPolicyEnum | string;
    public id?: Array<string>;
    public name?: string;
    public status?: Array<ListCoreSpacesRequestStatusEnum> | Array<string>;
    public constructor() { 
    }
    public withLimit(limit: number): ListCoreSpacesRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCoreSpacesRequest {
        this['offset'] = offset;
        return this;
    }
    public withTagKeyExists(tagKeyExists: Array<string>): ListCoreSpacesRequest {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: Array<string>  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): Array<string> | undefined {
        return this['tag_key_exists'];
    }
    public withTagKeyMatches(tagKeyMatches: Array<string>): ListCoreSpacesRequest {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: Array<string>  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): Array<string> | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: Array<string>): ListCoreSpacesRequest {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: Array<string>  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): Array<string> | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: ListCoreSpacesRequestTagMatchPolicyEnum | string): ListCoreSpacesRequest {
        this['tag_match_policy'] = tagMatchPolicy;
        return this;
    }
    public set tagMatchPolicy(tagMatchPolicy: ListCoreSpacesRequestTagMatchPolicyEnum | string  | undefined) {
        this['tag_match_policy'] = tagMatchPolicy;
    }
    public get tagMatchPolicy(): ListCoreSpacesRequestTagMatchPolicyEnum | string | undefined {
        return this['tag_match_policy'];
    }
    public withId(id: Array<string>): ListCoreSpacesRequest {
        this['id'] = id;
        return this;
    }
    public withName(name: string): ListCoreSpacesRequest {
        this['name'] = name;
        return this;
    }
    public withStatus(status: Array<ListCoreSpacesRequestStatusEnum> | Array<string>): ListCoreSpacesRequest {
        this['status'] = status;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreSpacesRequestTagMatchPolicyEnum {
    ALL = 'ALL',
    ANY = 'ANY'
}
/**
    * @export
    * @enum {string}
    */
export enum ListCoreSpacesRequestStatusEnum {
    CREATING = 'creating',
    RUNNING = 'running',
    CREATE_FAILED = 'create_failed'
}
