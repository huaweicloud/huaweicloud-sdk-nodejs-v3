

export class ListCoreSpaceBuiltinStrategiesRequest {
    public limit?: number;
    public offset?: number;
    public constructor() { 
    }
    public withLimit(limit: number): ListCoreSpaceBuiltinStrategiesRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCoreSpaceBuiltinStrategiesRequest {
        this['offset'] = offset;
        return this;
    }
}