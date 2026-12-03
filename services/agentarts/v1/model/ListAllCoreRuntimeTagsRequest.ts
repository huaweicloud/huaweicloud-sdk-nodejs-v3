

export class ListAllCoreRuntimeTagsRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ListAllCoreRuntimeTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListAllCoreRuntimeTagsRequest {
        this['limit'] = limit;
        return this;
    }
}