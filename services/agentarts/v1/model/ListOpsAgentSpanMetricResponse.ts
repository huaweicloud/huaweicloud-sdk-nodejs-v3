import { AgentSpanMetricInfo } from './AgentSpanMetricInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsAgentSpanMetricResponse extends SdkResponse {
    private 'agent_span_metric_list'?: Array<AgentSpanMetricInfo>;
    public constructor() { 
        super();
    }
    public withAgentSpanMetricList(agentSpanMetricList: Array<AgentSpanMetricInfo>): ListOpsAgentSpanMetricResponse {
        this['agent_span_metric_list'] = agentSpanMetricList;
        return this;
    }
    public set agentSpanMetricList(agentSpanMetricList: Array<AgentSpanMetricInfo>  | undefined) {
        this['agent_span_metric_list'] = agentSpanMetricList;
    }
    public get agentSpanMetricList(): Array<AgentSpanMetricInfo> | undefined {
        return this['agent_span_metric_list'];
    }
}