import { CoreRunLogsConfig } from './CoreRunLogsConfig';
import { CoreRunMetricsObservabilityConfig } from './CoreRunMetricsObservabilityConfig';
import { CoreRunTracingObservabilityConfig } from './CoreRunTracingObservabilityConfig';


export class CoreRunObservability {
    public logs?: CoreRunLogsConfig;
    public metrics?: CoreRunMetricsObservabilityConfig;
    public tracing?: CoreRunTracingObservabilityConfig;
    public constructor() { 
    }
    public withLogs(logs: CoreRunLogsConfig): CoreRunObservability {
        this['logs'] = logs;
        return this;
    }
    public withMetrics(metrics: CoreRunMetricsObservabilityConfig): CoreRunObservability {
        this['metrics'] = metrics;
        return this;
    }
    public withTracing(tracing: CoreRunTracingObservabilityConfig): CoreRunObservability {
        this['tracing'] = tracing;
        return this;
    }
}