

export class ListOpsLabelsRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ListOpsLabelsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsLabelsRequest {
        this['limit'] = limit;
        return this;
    }
}