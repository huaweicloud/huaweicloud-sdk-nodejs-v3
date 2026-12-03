import { OpsTuningStepMetric } from './OpsTuningStepMetric';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsModelTuningTaskMetricsResponse extends SdkResponse {
    public total?: number;
    public metrics?: Array<OpsTuningStepMetric>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListOpsModelTuningTaskMetricsResponse {
        this['total'] = total;
        return this;
    }
    public withMetrics(metrics: Array<OpsTuningStepMetric>): ListOpsModelTuningTaskMetricsResponse {
        this['metrics'] = metrics;
        return this;
    }
}