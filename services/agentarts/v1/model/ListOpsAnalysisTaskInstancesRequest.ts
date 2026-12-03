

export class ListOpsAnalysisTaskInstancesRequest {
    public offset?: number;
    public limit?: number;
    public status?: ListOpsAnalysisTaskInstancesRequestStatusEnum | string;
    private 'analysis_task_id'?: string;
    public constructor(analysisTaskId?: string) { 
        this['analysis_task_id'] = analysisTaskId;
    }
    public withOffset(offset: number): ListOpsAnalysisTaskInstancesRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsAnalysisTaskInstancesRequest {
        this['limit'] = limit;
        return this;
    }
    public withStatus(status: ListOpsAnalysisTaskInstancesRequestStatusEnum | string): ListOpsAnalysisTaskInstancesRequest {
        this['status'] = status;
        return this;
    }
    public withAnalysisTaskId(analysisTaskId: string): ListOpsAnalysisTaskInstancesRequest {
        this['analysis_task_id'] = analysisTaskId;
        return this;
    }
    public set analysisTaskId(analysisTaskId: string  | undefined) {
        this['analysis_task_id'] = analysisTaskId;
    }
    public get analysisTaskId(): string | undefined {
        return this['analysis_task_id'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListOpsAnalysisTaskInstancesRequestStatusEnum {
    SCHEDULED = 'scheduled',
    RUNNING = 'running',
    SKIPPED = 'skipped',
    SUCCESS = 'success',
    FAIL = 'fail',
    STOPPED = 'stopped'
}
