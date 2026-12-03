import { CoreAgentObservabilityConfigurationLogs } from './CoreAgentObservabilityConfigurationLogs';


export class CoreAgentObservabilityConfiguration {
    public logs?: CoreAgentObservabilityConfigurationLogs;
    public constructor() { 
    }
    public withLogs(logs: CoreAgentObservabilityConfigurationLogs): CoreAgentObservabilityConfiguration {
        this['logs'] = logs;
        return this;
    }
}