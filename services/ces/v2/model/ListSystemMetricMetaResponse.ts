import { MetricItem } from './MetricItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListSystemMetricMetaResponse extends SdkResponse {
    private 'system_metrics'?: Array<MetricItem>;
    public count?: number;
    public constructor() { 
        super();
    }
    public withSystemMetrics(systemMetrics: Array<MetricItem>): ListSystemMetricMetaResponse {
        this['system_metrics'] = systemMetrics;
        return this;
    }
    public set systemMetrics(systemMetrics: Array<MetricItem>  | undefined) {
        this['system_metrics'] = systemMetrics;
    }
    public get systemMetrics(): Array<MetricItem> | undefined {
        return this['system_metrics'];
    }
    public withCount(count: number): ListSystemMetricMetaResponse {
        this['count'] = count;
        return this;
    }
}