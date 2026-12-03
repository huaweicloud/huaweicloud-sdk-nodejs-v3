import { BatchCreateOpsAnalysisTaskTagsRequestBody } from './BatchCreateOpsAnalysisTaskTagsRequestBody';


export class BatchCreateOpsAnalysisTaskTagsRequest {
    private 'analysis_task_id'?: string;
    public body?: BatchCreateOpsAnalysisTaskTagsRequestBody;
    public constructor(analysisTaskId?: string) { 
        this['analysis_task_id'] = analysisTaskId;
    }
    public withAnalysisTaskId(analysisTaskId: string): BatchCreateOpsAnalysisTaskTagsRequest {
        this['analysis_task_id'] = analysisTaskId;
        return this;
    }
    public set analysisTaskId(analysisTaskId: string  | undefined) {
        this['analysis_task_id'] = analysisTaskId;
    }
    public get analysisTaskId(): string | undefined {
        return this['analysis_task_id'];
    }
    public withBody(body: BatchCreateOpsAnalysisTaskTagsRequestBody): BatchCreateOpsAnalysisTaskTagsRequest {
        this['body'] = body;
        return this;
    }
}