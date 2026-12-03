

export class ListAllOpsEvaluatorTmsTagsRequest {
    public limit?: number;
    public offset?: number;
    public constructor() { 
    }
    public withLimit(limit: number): ListAllOpsEvaluatorTmsTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListAllOpsEvaluatorTmsTagsRequest {
        this['offset'] = offset;
        return this;
    }
}