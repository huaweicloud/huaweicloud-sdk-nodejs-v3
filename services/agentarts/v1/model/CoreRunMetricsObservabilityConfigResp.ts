

export class CoreRunMetricsObservabilityConfigResp {
    public enabled?: boolean;
    private 'instance_id'?: string;
    public constructor() { 
    }
    public withEnabled(enabled: boolean): CoreRunMetricsObservabilityConfigResp {
        this['enabled'] = enabled;
        return this;
    }
    public withInstanceId(instanceId: string): CoreRunMetricsObservabilityConfigResp {
        this['instance_id'] = instanceId;
        return this;
    }
    public set instanceId(instanceId: string  | undefined) {
        this['instance_id'] = instanceId;
    }
    public get instanceId(): string | undefined {
        return this['instance_id'];
    }
}