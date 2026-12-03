import { ListRuntimeEndpointsByTagsRequestBody } from './ListRuntimeEndpointsByTagsRequestBody';


export class ListCoreRuntimeEndpointByTagsRequest {
    public offset?: number;
    public limit?: number;
    public body?: ListRuntimeEndpointsByTagsRequestBody;
    public constructor() { 
    }
    public withOffset(offset: number): ListCoreRuntimeEndpointByTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreRuntimeEndpointByTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withBody(body: ListRuntimeEndpointsByTagsRequestBody): ListCoreRuntimeEndpointByTagsRequest {
        this['body'] = body;
        return this;
    }
}