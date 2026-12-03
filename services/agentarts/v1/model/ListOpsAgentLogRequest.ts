

export class ListOpsAgentLogRequest {
    private 'agent_id'?: string;
    private 'start_time'?: string;
    private 'end_time'?: string;
    private 'trace_id'?: string;
    private 'span_id'?: string;
    public limit?: number;
    private 'scroll_id'?: string;
    public keyword?: string;
    public constructor(agentId?: string, startTime?: string, endTime?: string) { 
        this['agent_id'] = agentId;
        this['start_time'] = startTime;
        this['end_time'] = endTime;
    }
    public withAgentId(agentId: string): ListOpsAgentLogRequest {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withStartTime(startTime: string): ListOpsAgentLogRequest {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: string  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): string | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: string): ListOpsAgentLogRequest {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: string  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): string | undefined {
        return this['end_time'];
    }
    public withTraceId(traceId: string): ListOpsAgentLogRequest {
        this['trace_id'] = traceId;
        return this;
    }
    public set traceId(traceId: string  | undefined) {
        this['trace_id'] = traceId;
    }
    public get traceId(): string | undefined {
        return this['trace_id'];
    }
    public withSpanId(spanId: string): ListOpsAgentLogRequest {
        this['span_id'] = spanId;
        return this;
    }
    public set spanId(spanId: string  | undefined) {
        this['span_id'] = spanId;
    }
    public get spanId(): string | undefined {
        return this['span_id'];
    }
    public withLimit(limit: number): ListOpsAgentLogRequest {
        this['limit'] = limit;
        return this;
    }
    public withScrollId(scrollId: string): ListOpsAgentLogRequest {
        this['scroll_id'] = scrollId;
        return this;
    }
    public set scrollId(scrollId: string  | undefined) {
        this['scroll_id'] = scrollId;
    }
    public get scrollId(): string | undefined {
        return this['scroll_id'];
    }
    public withKeyword(keyword: string): ListOpsAgentLogRequest {
        this['keyword'] = keyword;
        return this;
    }
}