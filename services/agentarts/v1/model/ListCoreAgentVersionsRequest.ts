

export class ListCoreAgentVersionsRequest {
    private 'agent_id'?: string;
    public limit?: number;
    public offset?: number;
    public sort?: string;
    public constructor(agentId?: string) { 
        this['agent_id'] = agentId;
    }
    public withAgentId(agentId: string): ListCoreAgentVersionsRequest {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withLimit(limit: number): ListCoreAgentVersionsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCoreAgentVersionsRequest {
        this['offset'] = offset;
        return this;
    }
    public withSort(sort: string): ListCoreAgentVersionsRequest {
        this['sort'] = sort;
        return this;
    }
}