

export class ListAllOpsDatasetTmsTagsRequest {
    public limit?: number;
    public offset?: number;
    public constructor() { 
    }
    public withLimit(limit: number): ListAllOpsDatasetTmsTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListAllOpsDatasetTmsTagsRequest {
        this['offset'] = offset;
        return this;
    }
}