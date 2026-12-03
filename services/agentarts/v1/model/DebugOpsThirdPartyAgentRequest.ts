import { DebugOpsThirdPartyAgentRequestBody } from './DebugOpsThirdPartyAgentRequestBody';


export class DebugOpsThirdPartyAgentRequest {
    private 'agent_id'?: string;
    public body?: DebugOpsThirdPartyAgentRequestBody;
    public constructor(agentId?: string) { 
        this['agent_id'] = agentId;
    }
    public withAgentId(agentId: string): DebugOpsThirdPartyAgentRequest {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withBody(body: DebugOpsThirdPartyAgentRequestBody): DebugOpsThirdPartyAgentRequest {
        this['body'] = body;
        return this;
    }
}