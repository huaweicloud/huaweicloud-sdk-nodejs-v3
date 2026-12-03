import { ListCoreBrowsersByTagsRequestBody } from './ListCoreBrowsersByTagsRequestBody';


export class ListCoreBrowsersByTagsRequest {
    public offset?: number;
    public limit?: number;
    public body?: ListCoreBrowsersByTagsRequestBody;
    public constructor() { 
    }
    public withOffset(offset: number): ListCoreBrowsersByTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreBrowsersByTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withBody(body: ListCoreBrowsersByTagsRequestBody): ListCoreBrowsersByTagsRequest {
        this['body'] = body;
        return this;
    }
}