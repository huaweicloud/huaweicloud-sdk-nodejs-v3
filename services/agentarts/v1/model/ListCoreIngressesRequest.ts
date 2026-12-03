

export class ListCoreIngressesRequest {
    public name?: string;
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withName(name: string): ListCoreIngressesRequest {
        this['name'] = name;
        return this;
    }
    public withOffset(offset: number): ListCoreIngressesRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListCoreIngressesRequest {
        this['limit'] = limit;
        return this;
    }
}