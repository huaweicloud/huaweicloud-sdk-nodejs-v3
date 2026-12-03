

export class ListImChannelsRequest {
    public id?: string;
    public offset?: number;
    public limit?: number;
    public constructor(id?: string) { 
        this['id'] = id;
    }
    public withId(id: string): ListImChannelsRequest {
        this['id'] = id;
        return this;
    }
    public withOffset(offset: number): ListImChannelsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListImChannelsRequest {
        this['limit'] = limit;
        return this;
    }
}