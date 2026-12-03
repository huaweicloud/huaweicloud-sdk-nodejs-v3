import { ListCoreGatewaysByTagsRequestBody } from './ListCoreGatewaysByTagsRequestBody';


export class ListCoreGatewaysByTagsRequest {
    public offset?: number;
    public limit?: number;
    public body?: ListCoreGatewaysByTagsRequestBody;
    public constructor() { 
    }
    public withOffset(offset: number): ListCoreGatewaysByTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreGatewaysByTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withBody(body: ListCoreGatewaysByTagsRequestBody): ListCoreGatewaysByTagsRequest {
        this['body'] = body;
        return this;
    }
}