import { UpdateOpsAnalysisTaskRequestBody } from './UpdateOpsAnalysisTaskRequestBody';


export class UpdateOpsAnalysisTaskRequest {
    private 'analysis_task_id'?: string;
    public body?: UpdateOpsAnalysisTaskRequestBody;
    public constructor(analysisTaskId?: string) { 
        this['analysis_task_id'] = analysisTaskId;
    }
    public withAnalysisTaskId(analysisTaskId: string): UpdateOpsAnalysisTaskRequest {
        this['analysis_task_id'] = analysisTaskId;
        return this;
    }
    public set analysisTaskId(analysisTaskId: string  | undefined) {
        this['analysis_task_id'] = analysisTaskId;
    }
    public get analysisTaskId(): string | undefined {
        return this['analysis_task_id'];
    }
    public withBody(body: UpdateOpsAnalysisTaskRequestBody): UpdateOpsAnalysisTaskRequest {
        this['body'] = body;
        return this;
    }
}