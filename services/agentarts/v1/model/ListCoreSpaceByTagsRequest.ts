import { ListCoreSpacesByTagsRequestBody } from './ListCoreSpacesByTagsRequestBody';


export class ListCoreSpaceByTagsRequest {
    public offset?: number;
    public limit?: number;
    public body?: ListCoreSpacesByTagsRequestBody;
    public constructor() { 
    }
    public withOffset(offset: number): ListCoreSpaceByTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreSpaceByTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withBody(body: ListCoreSpacesByTagsRequestBody): ListCoreSpaceByTagsRequest {
        this['body'] = body;
        return this;
    }
}