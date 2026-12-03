import { CoreRunLogsConfigResp } from './CoreRunLogsConfigResp';
import { CoreRunMetricsObservabilityConfigResp } from './CoreRunMetricsObservabilityConfigResp';
import { CoreRunTracingObservabilityConfigResp } from './CoreRunTracingObservabilityConfigResp';


export class CoreRunObservabilityResp {
    public logs?: CoreRunLogsConfigResp;
    public metrics?: CoreRunMetricsObservabilityConfigResp;
    public tracing?: CoreRunTracingObservabilityConfigResp;
    public constructor() { 
    }
    public withLogs(logs: CoreRunLogsConfigResp): CoreRunObservabilityResp {
        this['logs'] = logs;
        return this;
    }
    public withMetrics(metrics: CoreRunMetricsObservabilityConfigResp): CoreRunObservabilityResp {
        this['metrics'] = metrics;
        return this;
    }
    public withTracing(tracing: CoreRunTracingObservabilityConfigResp): CoreRunObservabilityResp {
        this['tracing'] = tracing;
        return this;
    }
}