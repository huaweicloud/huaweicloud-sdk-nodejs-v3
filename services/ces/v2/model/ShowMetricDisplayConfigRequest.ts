

export class ShowMetricDisplayConfigRequest {
    public namespace?: string;
    public constructor(namespace?: string) { 
        this['namespace'] = namespace;
    }
    public withNamespace(namespace: string): ShowMetricDisplayConfigRequest {
        this['namespace'] = namespace;
        return this;
    }
}