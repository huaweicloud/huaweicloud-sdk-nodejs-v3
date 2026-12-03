

export class ListCoreRuntimeSpecsRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ListCoreRuntimeSpecsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreRuntimeSpecsRequest {
        this['limit'] = limit;
        return this;
    }
}