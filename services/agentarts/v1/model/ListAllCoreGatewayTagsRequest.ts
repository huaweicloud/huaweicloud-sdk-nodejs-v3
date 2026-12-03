

export class ListAllCoreGatewayTagsRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ListAllCoreGatewayTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListAllCoreGatewayTagsRequest {
        this['limit'] = limit;
        return this;
    }
}