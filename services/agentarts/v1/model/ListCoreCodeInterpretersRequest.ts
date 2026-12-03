

export class ListCoreCodeInterpretersRequest {
    public name?: string;
    public offset?: number;
    public limit?: number;
    private 'sort_key'?: ListCoreCodeInterpretersRequestSortKeyEnum | string;
    private 'sort_dir'?: ListCoreCodeInterpretersRequestSortDirEnum | string;
    private 'tag_key_exists'?: Array<string>;
    private 'tag_key_matches'?: Array<string>;
    private 'tag_value_matches'?: Array<string>;
    private 'tag_match_policy'?: ListCoreCodeInterpretersRequestTagMatchPolicyEnum | string;
    public constructor() { 
    }
    public withName(name: string): ListCoreCodeInterpretersRequest {
        this['name'] = name;
        return this;
    }
    public withOffset(offset: number): ListCoreCodeInterpretersRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreCodeInterpretersRequest {
        this['limit'] = limit;
        return this;
    }
    public withSortKey(sortKey: ListCoreCodeInterpretersRequestSortKeyEnum | string): ListCoreCodeInterpretersRequest {
        this['sort_key'] = sortKey;
        return this;
    }
    public set sortKey(sortKey: ListCoreCodeInterpretersRequestSortKeyEnum | string  | undefined) {
        this['sort_key'] = sortKey;
    }
    public get sortKey(): ListCoreCodeInterpretersRequestSortKeyEnum | string | undefined {
        return this['sort_key'];
    }
    public withSortDir(sortDir: ListCoreCodeInterpretersRequestSortDirEnum | string): ListCoreCodeInterpretersRequest {
        this['sort_dir'] = sortDir;
        return this;
    }
    public set sortDir(sortDir: ListCoreCodeInterpretersRequestSortDirEnum | string  | undefined) {
        this['sort_dir'] = sortDir;
    }
    public get sortDir(): ListCoreCodeInterpretersRequestSortDirEnum | string | undefined {
        return this['sort_dir'];
    }
    public withTagKeyExists(tagKeyExists: Array<string>): ListCoreCodeInterpretersRequest {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: Array<string>  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): Array<string> | undefined {
        return this['tag_key_exists'];
    }
    public withTagKeyMatches(tagKeyMatches: Array<string>): ListCoreCodeInterpretersRequest {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: Array<string>  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): Array<string> | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: Array<string>): ListCoreCodeInterpretersRequest {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: Array<string>  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): Array<string> | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: ListCoreCodeInterpretersRequestTagMatchPolicyEnum | string): ListCoreCodeInterpretersRequest {
        this['tag_match_policy'] = tagMatchPolicy;
        return this;
    }
    public set tagMatchPolicy(tagMatchPolicy: ListCoreCodeInterpretersRequestTagMatchPolicyEnum | string  | undefined) {
        this['tag_match_policy'] = tagMatchPolicy;
    }
    public get tagMatchPolicy(): ListCoreCodeInterpretersRequestTagMatchPolicyEnum | string | undefined {
        return this['tag_match_policy'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreCodeInterpretersRequestSortKeyEnum {
    CREATED_AT = 'created_at',
    UPDATED_AT = 'updated_at'
}
/**
    * @export
    * @enum {string}
    */
export enum ListCoreCodeInterpretersRequestSortDirEnum {
    ASC = 'asc',
    DESC = 'desc'
}
/**
    * @export
    * @enum {string}
    */
export enum ListCoreCodeInterpretersRequestTagMatchPolicyEnum {
    ALL = 'ALL',
    ANY = 'ANY'
}
