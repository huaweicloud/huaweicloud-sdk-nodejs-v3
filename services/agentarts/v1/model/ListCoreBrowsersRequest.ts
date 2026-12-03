

export class ListCoreBrowsersRequest {
    public name?: string;
    public offset?: number;
    public limit?: number;
    private 'sort_key'?: ListCoreBrowsersRequestSortKeyEnum | string;
    private 'sort_dir'?: ListCoreBrowsersRequestSortDirEnum | string;
    private 'tag_key_exists'?: Array<string>;
    private 'tag_key_matches'?: Array<string>;
    private 'tag_value_matches'?: Array<string>;
    private 'tag_match_policy'?: ListCoreBrowsersRequestTagMatchPolicyEnum | string;
    public constructor() { 
    }
    public withName(name: string): ListCoreBrowsersRequest {
        this['name'] = name;
        return this;
    }
    public withOffset(offset: number): ListCoreBrowsersRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreBrowsersRequest {
        this['limit'] = limit;
        return this;
    }
    public withSortKey(sortKey: ListCoreBrowsersRequestSortKeyEnum | string): ListCoreBrowsersRequest {
        this['sort_key'] = sortKey;
        return this;
    }
    public set sortKey(sortKey: ListCoreBrowsersRequestSortKeyEnum | string  | undefined) {
        this['sort_key'] = sortKey;
    }
    public get sortKey(): ListCoreBrowsersRequestSortKeyEnum | string | undefined {
        return this['sort_key'];
    }
    public withSortDir(sortDir: ListCoreBrowsersRequestSortDirEnum | string): ListCoreBrowsersRequest {
        this['sort_dir'] = sortDir;
        return this;
    }
    public set sortDir(sortDir: ListCoreBrowsersRequestSortDirEnum | string  | undefined) {
        this['sort_dir'] = sortDir;
    }
    public get sortDir(): ListCoreBrowsersRequestSortDirEnum | string | undefined {
        return this['sort_dir'];
    }
    public withTagKeyExists(tagKeyExists: Array<string>): ListCoreBrowsersRequest {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: Array<string>  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): Array<string> | undefined {
        return this['tag_key_exists'];
    }
    public withTagKeyMatches(tagKeyMatches: Array<string>): ListCoreBrowsersRequest {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: Array<string>  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): Array<string> | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: Array<string>): ListCoreBrowsersRequest {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: Array<string>  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): Array<string> | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: ListCoreBrowsersRequestTagMatchPolicyEnum | string): ListCoreBrowsersRequest {
        this['tag_match_policy'] = tagMatchPolicy;
        return this;
    }
    public set tagMatchPolicy(tagMatchPolicy: ListCoreBrowsersRequestTagMatchPolicyEnum | string  | undefined) {
        this['tag_match_policy'] = tagMatchPolicy;
    }
    public get tagMatchPolicy(): ListCoreBrowsersRequestTagMatchPolicyEnum | string | undefined {
        return this['tag_match_policy'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreBrowsersRequestSortKeyEnum {
    CREATED_AT = 'created_at',
    UPDATED_AT = 'updated_at'
}
/**
    * @export
    * @enum {string}
    */
export enum ListCoreBrowsersRequestSortDirEnum {
    ASC = 'asc',
    DESC = 'desc'
}
/**
    * @export
    * @enum {string}
    */
export enum ListCoreBrowsersRequestTagMatchPolicyEnum {
    ALL = 'ALL',
    ANY = 'ANY'
}
