

export class EnvironmentAgentBinding {
    private 'agent_id'?: string;
    private 'agent_name'?: string;
    public constructor(agentId?: string, agentName?: string) { 
        this['agent_id'] = agentId;
        this['agent_name'] = agentName;
    }
    public withAgentId(agentId: string): EnvironmentAgentBinding {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withAgentName(agentName: string): EnvironmentAgentBinding {
        this['agent_name'] = agentName;
        return this;
    }
    public set agentName(agentName: string  | undefined) {
        this['agent_name'] = agentName;
    }
    public get agentName(): string | undefined {
        return this['agent_name'];
    }
}