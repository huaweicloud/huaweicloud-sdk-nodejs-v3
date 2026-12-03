import { CreateOpsAgentObservationRequestBody } from './CreateOpsAgentObservationRequestBody';


export class UpdateOpsAgentObservationRequest {
    private 'agent_id'?: string;
    public body?: CreateOpsAgentObservationRequestBody;
    public constructor(agentId?: string) { 
        this['agent_id'] = agentId;
    }
    public withAgentId(agentId: string): UpdateOpsAgentObservationRequest {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withBody(body: CreateOpsAgentObservationRequestBody): UpdateOpsAgentObservationRequest {
        this['body'] = body;
        return this;
    }
}