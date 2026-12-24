

export class ShowCoreAgentProjectRequest {
    private 'agent_project_id'?: string;
    public constructor(agentProjectId?: string) { 
        this['agent_project_id'] = agentProjectId;
    }
    public withAgentProjectId(agentProjectId: string): ShowCoreAgentProjectRequest {
        this['agent_project_id'] = agentProjectId;
        return this;
    }
    public set agentProjectId(agentProjectId: string  | undefined) {
        this['agent_project_id'] = agentProjectId;
    }
    public get agentProjectId(): string | undefined {
        return this['agent_project_id'];
    }
}