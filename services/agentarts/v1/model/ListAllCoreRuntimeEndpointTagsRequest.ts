

export class ListAllCoreRuntimeEndpointTagsRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ListAllCoreRuntimeEndpointTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListAllCoreRuntimeEndpointTagsRequest {
        this['limit'] = limit;
        return this;
    }
}