import { ListCustomModelProvidersByTagsRequestBody } from './ListCustomModelProvidersByTagsRequestBody';


export class ListCustomModelProvidersByTagsRequest {
    public offset?: number;
    public limit?: number;
    public body?: ListCustomModelProvidersByTagsRequestBody;
    public constructor() { 
    }
    public withOffset(offset: number): ListCustomModelProvidersByTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCustomModelProvidersByTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withBody(body: ListCustomModelProvidersByTagsRequestBody): ListCustomModelProvidersByTagsRequest {
        this['body'] = body;
        return this;
    }
}