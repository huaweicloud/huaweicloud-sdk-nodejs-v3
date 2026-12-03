

export class ListAllCoreManagedAgentTagsRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ListAllCoreManagedAgentTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListAllCoreManagedAgentTagsRequest {
        this['limit'] = limit;
        return this;
    }
}