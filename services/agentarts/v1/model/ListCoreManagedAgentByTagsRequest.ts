import { ListCoreManagedAgentByTagsRequestBody } from './ListCoreManagedAgentByTagsRequestBody';


export class ListCoreManagedAgentByTagsRequest {
    public offset?: number;
    public limit?: number;
    public body?: ListCoreManagedAgentByTagsRequestBody;
    public constructor() { 
    }
    public withOffset(offset: number): ListCoreManagedAgentByTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreManagedAgentByTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withBody(body: ListCoreManagedAgentByTagsRequestBody): ListCoreManagedAgentByTagsRequest {
        this['body'] = body;
        return this;
    }
}