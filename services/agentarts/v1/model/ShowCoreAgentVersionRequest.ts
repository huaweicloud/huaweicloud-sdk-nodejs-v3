

export class ShowCoreAgentVersionRequest {
    private 'agent_id'?: string;
    public version?: string;
    public constructor(agentId?: string, version?: string) { 
        this['agent_id'] = agentId;
        this['version'] = version;
    }
    public withAgentId(agentId: string): ShowCoreAgentVersionRequest {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withVersion(version: string): ShowCoreAgentVersionRequest {
        this['version'] = version;
        return this;
    }
}