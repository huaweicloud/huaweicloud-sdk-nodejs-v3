

export class ListOpsAnalysisTaskFailureAffectedSessionsRequest {
    public offset?: number;
    public limit?: number;
    private 'analysis_task_id'?: string;
    private 'error_sub_category_name'?: string;
    public constructor(analysisTaskId?: string, errorSubCategoryName?: string) { 
        this['analysis_task_id'] = analysisTaskId;
        this['error_sub_category_name'] = errorSubCategoryName;
    }
    public withOffset(offset: number): ListOpsAnalysisTaskFailureAffectedSessionsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsAnalysisTaskFailureAffectedSessionsRequest {
        this['limit'] = limit;
        return this;
    }
    public withAnalysisTaskId(analysisTaskId: string): ListOpsAnalysisTaskFailureAffectedSessionsRequest {
        this['analysis_task_id'] = analysisTaskId;
        return this;
    }
    public set analysisTaskId(analysisTaskId: string  | undefined) {
        this['analysis_task_id'] = analysisTaskId;
    }
    public get analysisTaskId(): string | undefined {
        return this['analysis_task_id'];
    }
    public withErrorSubCategoryName(errorSubCategoryName: string): ListOpsAnalysisTaskFailureAffectedSessionsRequest {
        this['error_sub_category_name'] = errorSubCategoryName;
        return this;
    }
    public set errorSubCategoryName(errorSubCategoryName: string  | undefined) {
        this['error_sub_category_name'] = errorSubCategoryName;
    }
    public get errorSubCategoryName(): string | undefined {
        return this['error_sub_category_name'];
    }
}