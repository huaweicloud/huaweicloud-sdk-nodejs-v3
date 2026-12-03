

export class ResumeOpsAnalysisTaskRequest {
    private 'analysis_task_id'?: string;
    public constructor(analysisTaskId?: string) { 
        this['analysis_task_id'] = analysisTaskId;
    }
    public withAnalysisTaskId(analysisTaskId: string): ResumeOpsAnalysisTaskRequest {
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