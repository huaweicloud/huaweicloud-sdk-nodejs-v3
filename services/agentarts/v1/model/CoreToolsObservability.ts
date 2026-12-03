import { CoreToolsLogsConfig } from './CoreToolsLogsConfig';
import { CoreToolsMetricsObservabilityConfig } from './CoreToolsMetricsObservabilityConfig';
import { CoreToolsTracingObservabilityConfig } from './CoreToolsTracingObservabilityConfig';


export class CoreToolsObservability {
    public logs?: CoreToolsLogsConfig;
    public metrics?: CoreToolsMetricsObservabilityConfig;
    public tracing?: CoreToolsTracingObservabilityConfig;
    public constructor() { 
    }
    public withLogs(logs: CoreToolsLogsConfig): CoreToolsObservability {
        this['logs'] = logs;
        return this;
    }
    public withMetrics(metrics: CoreToolsMetricsObservabilityConfig): CoreToolsObservability {
        this['metrics'] = metrics;
        return this;
    }
    public withTracing(tracing: CoreToolsTracingObservabilityConfig): CoreToolsObservability {
        this['tracing'] = tracing;
        return this;
    }
}