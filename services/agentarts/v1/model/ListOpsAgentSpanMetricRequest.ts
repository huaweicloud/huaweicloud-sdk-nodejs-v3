

export class ListOpsAgentSpanMetricRequest {
    private 'agent_id'?: string;
    private 'span_name'?: string;
    private 'span_time'?: string;
    public constructor(agentId?: string, spanName?: string, spanTime?: string) { 
        this['agent_id'] = agentId;
        this['span_name'] = spanName;
        this['span_time'] = spanTime;
    }
    public withAgentId(agentId: string): ListOpsAgentSpanMetricRequest {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withSpanName(spanName: string): ListOpsAgentSpanMetricRequest {
        this['span_name'] = spanName;
        return this;
    }
    public set spanName(spanName: string  | undefined) {
        this['span_name'] = spanName;
    }
    public get spanName(): string | undefined {
        return this['span_name'];
    }
    public withSpanTime(spanTime: string): ListOpsAgentSpanMetricRequest {
        this['span_time'] = spanTime;
        return this;
    }
    public set spanTime(spanTime: string  | undefined) {
        this['span_time'] = spanTime;
    }
    public get spanTime(): string | undefined {
        return this['span_time'];
    }
}