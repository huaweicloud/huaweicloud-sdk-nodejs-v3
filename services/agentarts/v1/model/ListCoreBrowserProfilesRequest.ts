

export class ListCoreBrowserProfilesRequest {
    public name?: string;
    public offset?: number;
    public limit?: number;
    private 'sort_key'?: ListCoreBrowserProfilesRequestSortKeyEnum | string;
    private 'sort_dir'?: ListCoreBrowserProfilesRequestSortDirEnum | string;
    private 'tag_key_exists'?: Array<string>;
    private 'tag_key_matches'?: Array<string>;
    private 'tag_value_matches'?: Array<string>;
    private 'tag_match_policy'?: ListCoreBrowserProfilesRequestTagMatchPolicyEnum | string;
    public constructor() { 
    }
    public withName(name: string): ListCoreBrowserProfilesRequest {
        this['name'] = name;
        return this;
    }
    public withOffset(offset: number): ListCoreBrowserProfilesRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreBrowserProfilesRequest {
        this['limit'] = limit;
        return this;
    }
    public withSortKey(sortKey: ListCoreBrowserProfilesRequestSortKeyEnum | string): ListCoreBrowserProfilesRequest {
        this['sort_key'] = sortKey;
        return this;
    }
    public set sortKey(sortKey: ListCoreBrowserProfilesRequestSortKeyEnum | string  | undefined) {
        this['sort_key'] = sortKey;
    }
    public get sortKey(): ListCoreBrowserProfilesRequestSortKeyEnum | string | undefined {
        return this['sort_key'];
    }
    public withSortDir(sortDir: ListCoreBrowserProfilesRequestSortDirEnum | string): ListCoreBrowserProfilesRequest {
        this['sort_dir'] = sortDir;
        return this;
    }
    public set sortDir(sortDir: ListCoreBrowserProfilesRequestSortDirEnum | string  | undefined) {
        this['sort_dir'] = sortDir;
    }
    public get sortDir(): ListCoreBrowserProfilesRequestSortDirEnum | string | undefined {
        return this['sort_dir'];
    }
    public withTagKeyExists(tagKeyExists: Array<string>): ListCoreBrowserProfilesRequest {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: Array<string>  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): Array<string> | undefined {
        return this['tag_key_exists'];
    }
    public withTagKeyMatches(tagKeyMatches: Array<string>): ListCoreBrowserProfilesRequest {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: Array<string>  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): Array<string> | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: Array<string>): ListCoreBrowserProfilesRequest {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: Array<string>  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): Array<string> | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: ListCoreBrowserProfilesRequestTagMatchPolicyEnum | string): ListCoreBrowserProfilesRequest {
        this['tag_match_policy'] = tagMatchPolicy;
        return this;
    }
    public set tagMatchPolicy(tagMatchPolicy: ListCoreBrowserProfilesRequestTagMatchPolicyEnum | string  | undefined) {
        this['tag_match_policy'] = tagMatchPolicy;
    }
    public get tagMatchPolicy(): ListCoreBrowserProfilesRequestTagMatchPolicyEnum | string | undefined {
        return this['tag_match_policy'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreBrowserProfilesRequestSortKeyEnum {
    CREATED_AT = 'created_at'
}
/**
    * @export
    * @enum {string}
    */
export enum ListCoreBrowserProfilesRequestSortDirEnum {
    ASC = 'asc',
    DESC = 'desc'
}
/**
    * @export
    * @enum {string}
    */
export enum ListCoreBrowserProfilesRequestTagMatchPolicyEnum {
    ALL = 'ALL',
    ANY = 'ANY'
}
