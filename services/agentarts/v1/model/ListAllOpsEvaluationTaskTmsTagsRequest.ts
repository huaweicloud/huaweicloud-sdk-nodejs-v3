

export class ListAllOpsEvaluationTaskTmsTagsRequest {
    public limit?: number;
    public offset?: number;
    public constructor() { 
    }
    public withLimit(limit: number): ListAllOpsEvaluationTaskTmsTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListAllOpsEvaluationTaskTmsTagsRequest {
        this['offset'] = offset;
        return this;
    }
}