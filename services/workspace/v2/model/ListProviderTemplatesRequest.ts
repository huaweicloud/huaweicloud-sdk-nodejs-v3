

export class ListProviderTemplatesRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ListProviderTemplatesRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListProviderTemplatesRequest {
        this['limit'] = limit;
        return this;
    }
}