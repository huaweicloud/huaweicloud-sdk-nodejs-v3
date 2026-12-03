import { BatchDeleteOpsAnalysisTaskTagsRequestBody } from './BatchDeleteOpsAnalysisTaskTagsRequestBody';


export class BatchDeleteOpsAnalysisTaskTagsRequest {
    private 'analysis_task_id'?: string;
    public body?: BatchDeleteOpsAnalysisTaskTagsRequestBody;
    public constructor(analysisTaskId?: string) { 
        this['analysis_task_id'] = analysisTaskId;
    }
    public withAnalysisTaskId(analysisTaskId: string): BatchDeleteOpsAnalysisTaskTagsRequest {
        this['analysis_task_id'] = analysisTaskId;
        return this;
    }
    public set analysisTaskId(analysisTaskId: string  | undefined) {
        this['analysis_task_id'] = analysisTaskId;
    }
    public get analysisTaskId(): string | undefined {
        return this['analysis_task_id'];
    }
    public withBody(body: BatchDeleteOpsAnalysisTaskTagsRequestBody): BatchDeleteOpsAnalysisTaskTagsRequest {
        this['body'] = body;
        return this;
    }
}