import { CreateCoreAgentProjectTaskRequestBody } from './CreateCoreAgentProjectTaskRequestBody';


export class CreateCoreAgentProjectTaskRequest {
    private 'agent_project_id'?: string;
    public body?: CreateCoreAgentProjectTaskRequestBody;
    public constructor(agentProjectId?: string) { 
        this['agent_project_id'] = agentProjectId;
    }
    public withAgentProjectId(agentProjectId: string): CreateCoreAgentProjectTaskRequest {
        this['agent_project_id'] = agentProjectId;
        return this;
    }
    public set agentProjectId(agentProjectId: string  | undefined) {
        this['agent_project_id'] = agentProjectId;
    }
    public get agentProjectId(): string | undefined {
        return this['agent_project_id'];
    }
    public withBody(body: CreateCoreAgentProjectTaskRequestBody): CreateCoreAgentProjectTaskRequest {
        this['body'] = body;
        return this;
    }
}