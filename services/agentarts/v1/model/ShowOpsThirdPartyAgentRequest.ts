

export class ShowOpsThirdPartyAgentRequest {
    private 'agent_id'?: string;
    public type?: ShowOpsThirdPartyAgentRequestTypeEnum | string;
    public constructor(agentId?: string, type?: string) { 
        this['agent_id'] = agentId;
        this['type'] = type;
    }
    public withAgentId(agentId: string): ShowOpsThirdPartyAgentRequest {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withType(type: ShowOpsThirdPartyAgentRequestTypeEnum | string): ShowOpsThirdPartyAgentRequest {
        this['type'] = type;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowOpsThirdPartyAgentRequestTypeEnum {
    THIRD_PARTY_AGENT = 'third_party_agent',
    AGENT_RUNTIME = 'agent_runtime'
}
