

export class AgentSpanMetricValueInfo {
    public time?: number;
    public value?: string;
    public constructor() { 
    }
    public withTime(time: number): AgentSpanMetricValueInfo {
        this['time'] = time;
        return this;
    }
    public withValue(value: string): AgentSpanMetricValueInfo {
        this['value'] = value;
        return this;
    }
}