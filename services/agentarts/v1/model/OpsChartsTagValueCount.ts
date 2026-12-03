

export class OpsChartsTagValueCount {
    public value?: string;
    public count?: number;
    public constructor() { 
    }
    public withValue(value: string): OpsChartsTagValueCount {
        this['value'] = value;
        return this;
    }
    public withCount(count: number): OpsChartsTagValueCount {
        this['count'] = count;
        return this;
    }
}