

export class ListCustomModelProvidersRequest {
    public name?: string;
    public id?: string;
    private 'tag_key_exists'?: Array<string>;
    private 'tag_key_matches'?: Array<string>;
    private 'tag_value_matches'?: Array<string>;
    private 'tag_match_policy'?: ListCustomModelProvidersRequestTagMatchPolicyEnum | string;
    public limit?: number;
    public offset?: number;
    public constructor() { 
    }
    public withName(name: string): ListCustomModelProvidersRequest {
        this['name'] = name;
        return this;
    }
    public withId(id: string): ListCustomModelProvidersRequest {
        this['id'] = id;
        return this;
    }
    public withTagKeyExists(tagKeyExists: Array<string>): ListCustomModelProvidersRequest {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: Array<string>  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): Array<string> | undefined {
        return this['tag_key_exists'];
    }
    public withTagKeyMatches(tagKeyMatches: Array<string>): ListCustomModelProvidersRequest {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: Array<string>  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): Array<string> | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: Array<string>): ListCustomModelProvidersRequest {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: Array<string>  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): Array<string> | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: ListCustomModelProvidersRequestTagMatchPolicyEnum | string): ListCustomModelProvidersRequest {
        this['tag_match_policy'] = tagMatchPolicy;
        return this;
    }
    public set tagMatchPolicy(tagMatchPolicy: ListCustomModelProvidersRequestTagMatchPolicyEnum | string  | undefined) {
        this['tag_match_policy'] = tagMatchPolicy;
    }
    public get tagMatchPolicy(): ListCustomModelProvidersRequestTagMatchPolicyEnum | string | undefined {
        return this['tag_match_policy'];
    }
    public withLimit(limit: number): ListCustomModelProvidersRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCustomModelProvidersRequest {
        this['offset'] = offset;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCustomModelProvidersRequestTagMatchPolicyEnum {
    ALL = 'ALL',
    ANY = 'ANY'
}
