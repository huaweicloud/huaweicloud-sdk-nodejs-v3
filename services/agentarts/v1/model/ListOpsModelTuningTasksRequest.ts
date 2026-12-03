

export class ListOpsModelTuningTasksRequest {
    public offset?: number;
    public limit?: number;
    public name?: string;
    public status?: ListOpsModelTuningTasksRequestStatusEnum | string;
    private 'tag_key_exists'?: Array<string>;
    private 'tag_key_matches'?: Array<string>;
    private 'tag_value_matches'?: Array<string>;
    private 'tag_match_policy'?: string;
    public constructor() { 
    }
    public withOffset(offset: number): ListOpsModelTuningTasksRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsModelTuningTasksRequest {
        this['limit'] = limit;
        return this;
    }
    public withName(name: string): ListOpsModelTuningTasksRequest {
        this['name'] = name;
        return this;
    }
    public withStatus(status: ListOpsModelTuningTasksRequestStatusEnum | string): ListOpsModelTuningTasksRequest {
        this['status'] = status;
        return this;
    }
    public withTagKeyExists(tagKeyExists: Array<string>): ListOpsModelTuningTasksRequest {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: Array<string>  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): Array<string> | undefined {
        return this['tag_key_exists'];
    }
    public withTagKeyMatches(tagKeyMatches: Array<string>): ListOpsModelTuningTasksRequest {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: Array<string>  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): Array<string> | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: Array<string>): ListOpsModelTuningTasksRequest {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: Array<string>  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): Array<string> | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: string): ListOpsModelTuningTasksRequest {
        this['tag_match_policy'] = tagMatchPolicy;
        return this;
    }
    public set tagMatchPolicy(tagMatchPolicy: string  | undefined) {
        this['tag_match_policy'] = tagMatchPolicy;
    }
    public get tagMatchPolicy(): string | undefined {
        return this['tag_match_policy'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListOpsModelTuningTasksRequestStatusEnum {
    DRAFT = 'draft',
    TRAINING = 'training',
    STOPPED = 'stopped',
    SUCCESS = 'success',
    FAIL = 'fail'
}
