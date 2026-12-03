

export class ListOpsAnalysisTasksRequest {
    public offset?: number;
    public limit?: number;
    public name?: string;
    public status?: ListOpsAnalysisTasksRequestStatusEnum | string;
    private 'tag_key_exists'?: Array<string>;
    private 'tag_key_matches'?: Array<string>;
    private 'tag_value_matches'?: Array<string>;
    private 'tag_match_policy'?: string;
    public constructor() { 
    }
    public withOffset(offset: number): ListOpsAnalysisTasksRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsAnalysisTasksRequest {
        this['limit'] = limit;
        return this;
    }
    public withName(name: string): ListOpsAnalysisTasksRequest {
        this['name'] = name;
        return this;
    }
    public withStatus(status: ListOpsAnalysisTasksRequestStatusEnum | string): ListOpsAnalysisTasksRequest {
        this['status'] = status;
        return this;
    }
    public withTagKeyExists(tagKeyExists: Array<string>): ListOpsAnalysisTasksRequest {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: Array<string>  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): Array<string> | undefined {
        return this['tag_key_exists'];
    }
    public withTagKeyMatches(tagKeyMatches: Array<string>): ListOpsAnalysisTasksRequest {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: Array<string>  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): Array<string> | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: Array<string>): ListOpsAnalysisTasksRequest {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: Array<string>  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): Array<string> | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: string): ListOpsAnalysisTasksRequest {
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
export enum ListOpsAnalysisTasksRequestStatusEnum {
    DRAFT = 'draft',
    SCHEDULED = 'scheduled',
    RUNNING = 'running',
    PAUSED = 'paused',
    COMPLETED = 'completed',
    FAIL = 'fail',
    STOPPING = 'stopping',
    STOPPED = 'stopped'
}
