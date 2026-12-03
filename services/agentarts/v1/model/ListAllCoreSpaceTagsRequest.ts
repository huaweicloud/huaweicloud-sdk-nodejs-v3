

export class ListAllCoreSpaceTagsRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ListAllCoreSpaceTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListAllCoreSpaceTagsRequest {
        this['limit'] = limit;
        return this;
    }
}