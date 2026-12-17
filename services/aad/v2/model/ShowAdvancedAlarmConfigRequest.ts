

export class ShowAdvancedAlarmConfigRequest {
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withOffset(offset: number): ShowAdvancedAlarmConfigRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ShowAdvancedAlarmConfigRequest {
        this['limit'] = limit;
        return this;
    }
}