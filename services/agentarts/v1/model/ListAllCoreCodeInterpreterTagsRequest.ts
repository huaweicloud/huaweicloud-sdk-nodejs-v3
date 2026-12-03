

export class ListAllCoreCodeInterpreterTagsRequest {
    public limit?: number;
    public offset?: number;
    public constructor() { 
    }
    public withLimit(limit: number): ListAllCoreCodeInterpreterTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListAllCoreCodeInterpreterTagsRequest {
        this['offset'] = offset;
        return this;
    }
}