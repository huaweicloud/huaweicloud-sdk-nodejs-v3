

export class ListSimpleTopNDimsRequest {
    public namespace?: ListSimpleTopNDimsRequestNamespaceEnum | string;
    private 'metric_name'?: string;
    private 'filter_dims'?: string;
    public timestamp?: string;
    private 'top_n'?: number;
    public constructor(namespace?: string, metricName?: string, filterDims?: string, timestamp?: string) { 
        this['namespace'] = namespace;
        this['metric_name'] = metricName;
        this['filter_dims'] = filterDims;
        this['timestamp'] = timestamp;
    }
    public withNamespace(namespace: ListSimpleTopNDimsRequestNamespaceEnum | string): ListSimpleTopNDimsRequest {
        this['namespace'] = namespace;
        return this;
    }
    public withMetricName(metricName: string): ListSimpleTopNDimsRequest {
        this['metric_name'] = metricName;
        return this;
    }
    public set metricName(metricName: string  | undefined) {
        this['metric_name'] = metricName;
    }
    public get metricName(): string | undefined {
        return this['metric_name'];
    }
    public withFilterDims(filterDims: string): ListSimpleTopNDimsRequest {
        this['filter_dims'] = filterDims;
        return this;
    }
    public set filterDims(filterDims: string  | undefined) {
        this['filter_dims'] = filterDims;
    }
    public get filterDims(): string | undefined {
        return this['filter_dims'];
    }
    public withTimestamp(timestamp: string): ListSimpleTopNDimsRequest {
        this['timestamp'] = timestamp;
        return this;
    }
    public withTopN(topN: number): ListSimpleTopNDimsRequest {
        this['top_n'] = topN;
        return this;
    }
    public set topN(topN: number  | undefined) {
        this['top_n'] = topN;
    }
    public get topN(): number | undefined {
        return this['top_n'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListSimpleTopNDimsRequestNamespaceEnum {
    SYS_NAT = 'SYS.NAT',
    SYS_DCAAS = 'SYS.DCAAS'
}
