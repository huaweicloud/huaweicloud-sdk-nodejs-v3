import { UpdateCoreAgentRequestBody } from './UpdateCoreAgentRequestBody';


export class UpdateCoreAgentRequest {
    private 'agent_id'?: string;
    public body?: UpdateCoreAgentRequestBody;
    public constructor(agentId?: string) { 
        this['agent_id'] = agentId;
    }
    public withAgentId(agentId: string): UpdateCoreAgentRequest {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withBody(body: UpdateCoreAgentRequestBody): UpdateCoreAgentRequest {
        this['body'] = body;
        return this;
    }
}