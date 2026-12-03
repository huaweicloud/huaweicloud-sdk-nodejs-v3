

export class ListAllCoreBrowserTagsRequest {
    public limit?: number;
    public offset?: number;
    public constructor() { 
    }
    public withLimit(limit: number): ListAllCoreBrowserTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListAllCoreBrowserTagsRequest {
        this['offset'] = offset;
        return this;
    }
}