import { ListRuntimesByTagsRequestBody } from './ListRuntimesByTagsRequestBody';


export class ListCoreRuntimeByTagsRequest {
    public offset?: number;
    public limit?: number;
    public body?: ListRuntimesByTagsRequestBody;
    public constructor() { 
    }
    public withOffset(offset: number): ListCoreRuntimeByTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreRuntimeByTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withBody(body: ListRuntimesByTagsRequestBody): ListCoreRuntimeByTagsRequest {
        this['body'] = body;
        return this;
    }
}