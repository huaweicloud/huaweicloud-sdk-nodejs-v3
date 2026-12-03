

export class Metric {
    private 'metric_name'?: string;
    private 'metric_value'?: number;
    private 'string_value'?: string;
    public constructor() { 
    }
    public withMetricName(metricName: string): Metric {
        this['metric_name'] = metricName;
        return this;
    }
    public set metricName(metricName: string  | undefined) {
        this['metric_name'] = metricName;
    }
    public get metricName(): string | undefined {
        return this['metric_name'];
    }
    public withMetricValue(metricValue: number): Metric {
        this['metric_value'] = metricValue;
        return this;
    }
    public set metricValue(metricValue: number  | undefined) {
        this['metric_value'] = metricValue;
    }
    public get metricValue(): number | undefined {
        return this['metric_value'];
    }
    public withStringValue(stringValue: string): Metric {
        this['string_value'] = stringValue;
        return this;
    }
    public set stringValue(stringValue: string  | undefined) {
        this['string_value'] = stringValue;
    }
    public get stringValue(): string | undefined {
        return this['string_value'];
    }
}