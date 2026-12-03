

export class ListAllCustomModelProviderTagsRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ListAllCustomModelProviderTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListAllCustomModelProviderTagsRequest {
        this['limit'] = limit;
        return this;
    }
}