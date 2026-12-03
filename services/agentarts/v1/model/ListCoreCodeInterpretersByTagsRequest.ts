import { ListCoreCodeInterpretersByTagsRequestBody } from './ListCoreCodeInterpretersByTagsRequestBody';


export class ListCoreCodeInterpretersByTagsRequest {
    public offset?: number;
    public limit?: number;
    public body?: ListCoreCodeInterpretersByTagsRequestBody;
    public constructor() { 
    }
    public withOffset(offset: number): ListCoreCodeInterpretersByTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreCodeInterpretersByTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withBody(body: ListCoreCodeInterpretersByTagsRequestBody): ListCoreCodeInterpretersByTagsRequest {
        this['body'] = body;
        return this;
    }
}