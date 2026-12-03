

export class ListOpsAgentTuningTasksRequest {
    public offset?: number;
    public limit?: number;
    public name?: string;
    public type?: ListOpsAgentTuningTasksRequestTypeEnum | string;
    public status?: ListOpsAgentTuningTasksRequestStatusEnum | string;
    private 'analysis_task_id'?: string;
    private 'tag_key_exists'?: Array<string>;
    private 'tag_key_matches'?: Array<string>;
    private 'tag_value_matches'?: Array<string>;
    private 'tag_match_policy'?: string;
    public constructor() { 
    }
    public withOffset(offset: number): ListOpsAgentTuningTasksRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsAgentTuningTasksRequest {
        this['limit'] = limit;
        return this;
    }
    public withName(name: string): ListOpsAgentTuningTasksRequest {
        this['name'] = name;
        return this;
    }
    public withType(type: ListOpsAgentTuningTasksRequestTypeEnum | string): ListOpsAgentTuningTasksRequest {
        this['type'] = type;
        return this;
    }
    public withStatus(status: ListOpsAgentTuningTasksRequestStatusEnum | string): ListOpsAgentTuningTasksRequest {
        this['status'] = status;
        return this;
    }
    public withAnalysisTaskId(analysisTaskId: string): ListOpsAgentTuningTasksRequest {
        this['analysis_task_id'] = analysisTaskId;
        return this;
    }
    public set analysisTaskId(analysisTaskId: string  | undefined) {
        this['analysis_task_id'] = analysisTaskId;
    }
    public get analysisTaskId(): string | undefined {
        return this['analysis_task_id'];
    }
    public withTagKeyExists(tagKeyExists: Array<string>): ListOpsAgentTuningTasksRequest {
        this['tag_key_exists'] = tagKeyExists;
        return this;
    }
    public set tagKeyExists(tagKeyExists: Array<string>  | undefined) {
        this['tag_key_exists'] = tagKeyExists;
    }
    public get tagKeyExists(): Array<string> | undefined {
        return this['tag_key_exists'];
    }
    public withTagKeyMatches(tagKeyMatches: Array<string>): ListOpsAgentTuningTasksRequest {
        this['tag_key_matches'] = tagKeyMatches;
        return this;
    }
    public set tagKeyMatches(tagKeyMatches: Array<string>  | undefined) {
        this['tag_key_matches'] = tagKeyMatches;
    }
    public get tagKeyMatches(): Array<string> | undefined {
        return this['tag_key_matches'];
    }
    public withTagValueMatches(tagValueMatches: Array<string>): ListOpsAgentTuningTasksRequest {
        this['tag_value_matches'] = tagValueMatches;
        return this;
    }
    public set tagValueMatches(tagValueMatches: Array<string>  | undefined) {
        this['tag_value_matches'] = tagValueMatches;
    }
    public get tagValueMatches(): Array<string> | undefined {
        return this['tag_value_matches'];
    }
    public withTagMatchPolicy(tagMatchPolicy: string): ListOpsAgentTuningTasksRequest {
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
export enum ListOpsAgentTuningTasksRequestTypeEnum {
    TOOL = 'tool',
    SKILL = 'skill'
}
/**
    * @export
    * @enum {string}
    */
export enum ListOpsAgentTuningTasksRequestStatusEnum {
    DRAFT = 'draft',
    RUNNING = 'running',
    STOPPED = 'stopped',
    SUCCESS = 'success',
    FAIL = 'fail'
}
