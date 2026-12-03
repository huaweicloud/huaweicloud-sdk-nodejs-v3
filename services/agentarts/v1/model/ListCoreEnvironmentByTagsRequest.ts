import { ListCoreEnvironmentByTagsRequestBody } from './ListCoreEnvironmentByTagsRequestBody';


export class ListCoreEnvironmentByTagsRequest {
    public offset?: number;
    public limit?: number;
    public body?: ListCoreEnvironmentByTagsRequestBody;
    public constructor() { 
    }
    public withOffset(offset: number): ListCoreEnvironmentByTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreEnvironmentByTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withBody(body: ListCoreEnvironmentByTagsRequestBody): ListCoreEnvironmentByTagsRequest {
        this['body'] = body;
        return this;
    }
}