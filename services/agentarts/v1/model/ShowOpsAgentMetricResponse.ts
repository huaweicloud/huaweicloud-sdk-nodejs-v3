import { MetricResponse } from './MetricResponse';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsAgentMetricResponse extends SdkResponse {
    private 'metric_agent_list'?: Array<MetricResponse>;
    public constructor() { 
        super();
    }
    public withMetricAgentList(metricAgentList: Array<MetricResponse>): ShowOpsAgentMetricResponse {
        this['metric_agent_list'] = metricAgentList;
        return this;
    }
    public set metricAgentList(metricAgentList: Array<MetricResponse>  | undefined) {
        this['metric_agent_list'] = metricAgentList;
    }
    public get metricAgentList(): Array<MetricResponse> | undefined {
        return this['metric_agent_list'];
    }
}