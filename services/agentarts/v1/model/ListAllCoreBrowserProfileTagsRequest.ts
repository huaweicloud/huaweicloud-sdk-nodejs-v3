

export class ListAllCoreBrowserProfileTagsRequest {
    public limit?: number;
    public offset?: number;
    public constructor() { 
    }
    public withLimit(limit: number): ListAllCoreBrowserProfileTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListAllCoreBrowserProfileTagsRequest {
        this['offset'] = offset;
        return this;
    }
}