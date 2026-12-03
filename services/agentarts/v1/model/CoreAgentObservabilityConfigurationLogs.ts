

export class CoreAgentObservabilityConfigurationLogs {
    public enabled?: boolean;
    public constructor() { 
    }
    public withEnabled(enabled: boolean): CoreAgentObservabilityConfigurationLogs {
        this['enabled'] = enabled;
        return this;
    }
}