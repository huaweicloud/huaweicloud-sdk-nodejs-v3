import { ListCoreBrowserProfilesByTagsRequestBody } from './ListCoreBrowserProfilesByTagsRequestBody';


export class ListCoreBrowserProfilesByTagsRequest {
    public offset?: number;
    public limit?: number;
    public body?: ListCoreBrowserProfilesByTagsRequestBody;
    public constructor() { 
    }
    public withOffset(offset: number): ListCoreBrowserProfilesByTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreBrowserProfilesByTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withBody(body: ListCoreBrowserProfilesByTagsRequestBody): ListCoreBrowserProfilesByTagsRequest {
        this['body'] = body;
        return this;
    }
}