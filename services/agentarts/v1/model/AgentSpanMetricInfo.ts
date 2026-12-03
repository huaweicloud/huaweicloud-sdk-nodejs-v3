import { AgentSpanMetricValueInfo } from './AgentSpanMetricValueInfo';


export class AgentSpanMetricInfo {
    private 'metric_name'?: string;
    private 'metric_total_value'?: number;
    private 'agent_metric_value_list'?: Array<AgentSpanMetricValueInfo>;
    public constructor() { 
    }
    public withMetricName(metricName: string): AgentSpanMetricInfo {
        this['metric_name'] = metricName;
        return this;
    }
    public set metricName(metricName: string  | undefined) {
        this['metric_name'] = metricName;
    }
    public get metricName(): string | undefined {
        return this['metric_name'];
    }
    public withMetricTotalValue(metricTotalValue: number): AgentSpanMetricInfo {
        this['metric_total_value'] = metricTotalValue;
        return this;
    }
    public set metricTotalValue(metricTotalValue: number  | undefined) {
        this['metric_total_value'] = metricTotalValue;
    }
    public get metricTotalValue(): number | undefined {
        return this['metric_total_value'];
    }
    public withAgentMetricValueList(agentMetricValueList: Array<AgentSpanMetricValueInfo>): AgentSpanMetricInfo {
        this['agent_metric_value_list'] = agentMetricValueList;
        return this;
    }
    public set agentMetricValueList(agentMetricValueList: Array<AgentSpanMetricValueInfo>  | undefined) {
        this['agent_metric_value_list'] = agentMetricValueList;
    }
    public get agentMetricValueList(): Array<AgentSpanMetricValueInfo> | undefined {
        return this['agent_metric_value_list'];
    }
}