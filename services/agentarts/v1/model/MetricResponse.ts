

export class MetricResponse {
    private 'metric_name'?: string;
    public total?: number;
    private 'draft_total'?: number;
    private 'release_total'?: number;
    public constructor() { 
    }
    public withMetricName(metricName: string): MetricResponse {
        this['metric_name'] = metricName;
        return this;
    }
    public set metricName(metricName: string  | undefined) {
        this['metric_name'] = metricName;
    }
    public get metricName(): string | undefined {
        return this['metric_name'];
    }
    public withTotal(total: number): MetricResponse {
        this['total'] = total;
        return this;
    }
    public withDraftTotal(draftTotal: number): MetricResponse {
        this['draft_total'] = draftTotal;
        return this;
    }
    public set draftTotal(draftTotal: number  | undefined) {
        this['draft_total'] = draftTotal;
    }
    public get draftTotal(): number | undefined {
        return this['draft_total'];
    }
    public withReleaseTotal(releaseTotal: number): MetricResponse {
        this['release_total'] = releaseTotal;
        return this;
    }
    public set releaseTotal(releaseTotal: number  | undefined) {
        this['release_total'] = releaseTotal;
    }
    public get releaseTotal(): number | undefined {
        return this['release_total'];
    }
}