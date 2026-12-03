

export class ListOpsThirdPartyAgentsRequest {
    public type?: ListOpsThirdPartyAgentsRequestTypeEnum | string;
    private 'agent_type'?: ListOpsThirdPartyAgentsRequestAgentTypeEnum | string;
    private 'agent_name'?: string;
    public constructor(type?: string) { 
        this['type'] = type;
    }
    public withType(type: ListOpsThirdPartyAgentsRequestTypeEnum | string): ListOpsThirdPartyAgentsRequest {
        this['type'] = type;
        return this;
    }
    public withAgentType(agentType: ListOpsThirdPartyAgentsRequestAgentTypeEnum | string): ListOpsThirdPartyAgentsRequest {
        this['agent_type'] = agentType;
        return this;
    }
    public set agentType(agentType: ListOpsThirdPartyAgentsRequestAgentTypeEnum | string  | undefined) {
        this['agent_type'] = agentType;
    }
    public get agentType(): ListOpsThirdPartyAgentsRequestAgentTypeEnum | string | undefined {
        return this['agent_type'];
    }
    public withAgentName(agentName: string): ListOpsThirdPartyAgentsRequest {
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

/**
    * @export
    * @enum {string}
    */
export enum ListOpsThirdPartyAgentsRequestTypeEnum {
    THIRD_PARTY_AGENT = 'third_party_agent',
    AGENT_RUNTIME = 'agent_runtime'
}
/**
    * @export
    * @enum {string}
    */
export enum ListOpsThirdPartyAgentsRequestAgentTypeEnum {
    WORKFLOW = 'workflow',
    AGENT = 'agent',
    MULTIAGENTS = 'multiagents'
}
