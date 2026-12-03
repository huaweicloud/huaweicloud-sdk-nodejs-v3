

export class ListOpsAgentRuntLogRequest {
    private 'agent_run_id'?: string;
    private 'log_type'?: string;
    private 'resource_type'?: ListOpsAgentRuntLogRequestResourceTypeEnum | string;
    private 'user_id'?: string;
    private 'start_time'?: string;
    private 'end_time'?: string;
    public limit?: number;
    private 'scroll_id'?: string;
    public keyword?: string;
    private 'line_num'?: string;
    private 'is_desc'?: boolean;
    public constructor(agentRunId?: string, logType?: string, startTime?: string, endTime?: string) { 
        this['agent_run_id'] = agentRunId;
        this['log_type'] = logType;
        this['start_time'] = startTime;
        this['end_time'] = endTime;
    }
    public withAgentRunId(agentRunId: string): ListOpsAgentRuntLogRequest {
        this['agent_run_id'] = agentRunId;
        return this;
    }
    public set agentRunId(agentRunId: string  | undefined) {
        this['agent_run_id'] = agentRunId;
    }
    public get agentRunId(): string | undefined {
        return this['agent_run_id'];
    }
    public withLogType(logType: string): ListOpsAgentRuntLogRequest {
        this['log_type'] = logType;
        return this;
    }
    public set logType(logType: string  | undefined) {
        this['log_type'] = logType;
    }
    public get logType(): string | undefined {
        return this['log_type'];
    }
    public withResourceType(resourceType: ListOpsAgentRuntLogRequestResourceTypeEnum | string): ListOpsAgentRuntLogRequest {
        this['resource_type'] = resourceType;
        return this;
    }
    public set resourceType(resourceType: ListOpsAgentRuntLogRequestResourceTypeEnum | string  | undefined) {
        this['resource_type'] = resourceType;
    }
    public get resourceType(): ListOpsAgentRuntLogRequestResourceTypeEnum | string | undefined {
        return this['resource_type'];
    }
    public withUserId(userId: string): ListOpsAgentRuntLogRequest {
        this['user_id'] = userId;
        return this;
    }
    public set userId(userId: string  | undefined) {
        this['user_id'] = userId;
    }
    public get userId(): string | undefined {
        return this['user_id'];
    }
    public withStartTime(startTime: string): ListOpsAgentRuntLogRequest {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: string  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): string | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: string): ListOpsAgentRuntLogRequest {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: string  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): string | undefined {
        return this['end_time'];
    }
    public withLimit(limit: number): ListOpsAgentRuntLogRequest {
        this['limit'] = limit;
        return this;
    }
    public withScrollId(scrollId: string): ListOpsAgentRuntLogRequest {
        this['scroll_id'] = scrollId;
        return this;
    }
    public set scrollId(scrollId: string  | undefined) {
        this['scroll_id'] = scrollId;
    }
    public get scrollId(): string | undefined {
        return this['scroll_id'];
    }
    public withKeyword(keyword: string): ListOpsAgentRuntLogRequest {
        this['keyword'] = keyword;
        return this;
    }
    public withLineNum(lineNum: string): ListOpsAgentRuntLogRequest {
        this['line_num'] = lineNum;
        return this;
    }
    public set lineNum(lineNum: string  | undefined) {
        this['line_num'] = lineNum;
    }
    public get lineNum(): string | undefined {
        return this['line_num'];
    }
    public withIsDesc(isDesc: boolean): ListOpsAgentRuntLogRequest {
        this['is_desc'] = isDesc;
        return this;
    }
    public set isDesc(isDesc: boolean  | undefined) {
        this['is_desc'] = isDesc;
    }
    public get isDesc(): boolean | undefined {
        return this['is_desc'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListOpsAgentRuntLogRequestResourceTypeEnum {
    AGENT = 'agent',
    WORKFLOW = 'workflow',
    MULTIAGENTS = 'multiagents'
}
