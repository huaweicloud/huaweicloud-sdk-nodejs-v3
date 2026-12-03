

export class CoreRunTracingObservabilityConfig {
    public enabled?: boolean;
    private 'service_group'?: string;
    public constructor() { 
    }
    public withEnabled(enabled: boolean): CoreRunTracingObservabilityConfig {
        this['enabled'] = enabled;
        return this;
    }
    public withServiceGroup(serviceGroup: string): CoreRunTracingObservabilityConfig {
        this['service_group'] = serviceGroup;
        return this;
    }
    public set serviceGroup(serviceGroup: string  | undefined) {
        this['service_group'] = serviceGroup;
    }
    public get serviceGroup(): string | undefined {
        return this['service_group'];
    }
}