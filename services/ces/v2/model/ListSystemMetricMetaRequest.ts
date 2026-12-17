

export class ListSystemMetricMetaRequest {
    public language?: string;
    public namespace?: string;
    private 'dim_name'?: string;
    private 'metric_name'?: string;
    public offset?: number;
    public limit?: number;
    public constructor(language?: string) { 
        this['language'] = language;
    }
    public withLanguage(language: string): ListSystemMetricMetaRequest {
        this['language'] = language;
        return this;
    }
    public withNamespace(namespace: string): ListSystemMetricMetaRequest {
        this['namespace'] = namespace;
        return this;
    }
    public withDimName(dimName: string): ListSystemMetricMetaRequest {
        this['dim_name'] = dimName;
        return this;
    }
    public set dimName(dimName: string  | undefined) {
        this['dim_name'] = dimName;
    }
    public get dimName(): string | undefined {
        return this['dim_name'];
    }
    public withMetricName(metricName: string): ListSystemMetricMetaRequest {
        this['metric_name'] = metricName;
        return this;
    }
    public set metricName(metricName: string  | undefined) {
        this['metric_name'] = metricName;
    }
    public get metricName(): string | undefined {
        return this['metric_name'];
    }
    public withOffset(offset: number): ListSystemMetricMetaRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListSystemMetricMetaRequest {
        this['limit'] = limit;
        return this;
    }
}