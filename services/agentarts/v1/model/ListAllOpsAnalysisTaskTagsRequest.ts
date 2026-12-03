

export class ListAllOpsAnalysisTaskTagsRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ListAllOpsAnalysisTaskTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListAllOpsAnalysisTaskTagsRequest {
        this['limit'] = limit;
        return this;
    }
}