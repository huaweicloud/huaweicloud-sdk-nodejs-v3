

export class ListAllOpsModelTuningTaskTagsRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ListAllOpsModelTuningTaskTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListAllOpsModelTuningTaskTagsRequest {
        this['limit'] = limit;
        return this;
    }
}