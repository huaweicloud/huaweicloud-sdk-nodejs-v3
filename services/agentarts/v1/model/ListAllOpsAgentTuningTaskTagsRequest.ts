

export class ListAllOpsAgentTuningTaskTagsRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ListAllOpsAgentTuningTaskTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListAllOpsAgentTuningTaskTagsRequest {
        this['limit'] = limit;
        return this;
    }
}