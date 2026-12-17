

export class MetricItem {
    public namespace?: string;
    private 'namespace_label'?: string;
    private 'dim_name'?: string;
    private 'dim_name_label'?: string;
    private 'metric_name'?: string;
    private 'metric_name_label'?: string;
    public description?: string;
    public period?: number;
    public unit?: string;
    private 'is_report_continuously'?: boolean;
    public constructor() { 
    }
    public withNamespace(namespace: string): MetricItem {
        this['namespace'] = namespace;
        return this;
    }
    public withNamespaceLabel(namespaceLabel: string): MetricItem {
        this['namespace_label'] = namespaceLabel;
        return this;
    }
    public set namespaceLabel(namespaceLabel: string  | undefined) {
        this['namespace_label'] = namespaceLabel;
    }
    public get namespaceLabel(): string | undefined {
        return this['namespace_label'];
    }
    public withDimName(dimName: string): MetricItem {
        this['dim_name'] = dimName;
        return this;
    }
    public set dimName(dimName: string  | undefined) {
        this['dim_name'] = dimName;
    }
    public get dimName(): string | undefined {
        return this['dim_name'];
    }
    public withDimNameLabel(dimNameLabel: string): MetricItem {
        this['dim_name_label'] = dimNameLabel;
        return this;
    }
    public set dimNameLabel(dimNameLabel: string  | undefined) {
        this['dim_name_label'] = dimNameLabel;
    }
    public get dimNameLabel(): string | undefined {
        return this['dim_name_label'];
    }
    public withMetricName(metricName: string): MetricItem {
        this['metric_name'] = metricName;
        return this;
    }
    public set metricName(metricName: string  | undefined) {
        this['metric_name'] = metricName;
    }
    public get metricName(): string | undefined {
        return this['metric_name'];
    }
    public withMetricNameLabel(metricNameLabel: string): MetricItem {
        this['metric_name_label'] = metricNameLabel;
        return this;
    }
    public set metricNameLabel(metricNameLabel: string  | undefined) {
        this['metric_name_label'] = metricNameLabel;
    }
    public get metricNameLabel(): string | undefined {
        return this['metric_name_label'];
    }
    public withDescription(description: string): MetricItem {
        this['description'] = description;
        return this;
    }
    public withPeriod(period: number): MetricItem {
        this['period'] = period;
        return this;
    }
    public withUnit(unit: string): MetricItem {
        this['unit'] = unit;
        return this;
    }
    public withIsReportContinuously(isReportContinuously: boolean): MetricItem {
        this['is_report_continuously'] = isReportContinuously;
        return this;
    }
    public set isReportContinuously(isReportContinuously: boolean  | undefined) {
        this['is_report_continuously'] = isReportContinuously;
    }
    public get isReportContinuously(): boolean | undefined {
        return this['is_report_continuously'];
    }
}