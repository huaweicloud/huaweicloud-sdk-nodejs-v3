

export class ListAllCoreEnvironmentTagsRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ListAllCoreEnvironmentTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListAllCoreEnvironmentTagsRequest {
        this['limit'] = limit;
        return this;
    }
}