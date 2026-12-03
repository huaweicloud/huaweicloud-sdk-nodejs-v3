

export class ListOpsAgentObservationRequest {
    private 'agent_id'?: string;
    public page?: number;
    private 'page_size'?: number;
    private 'agent_name'?: string;
    private 'agent_type'?: ListOpsAgentObservationRequestAgentTypeEnum | string;
    public constructor(page?: number, pageSize?: number) { 
        this['page'] = page;
        this['page_size'] = pageSize;
    }
    public withAgentId(agentId: string): ListOpsAgentObservationRequest {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withPage(page: number): ListOpsAgentObservationRequest {
        this['page'] = page;
        return this;
    }
    public withPageSize(pageSize: number): ListOpsAgentObservationRequest {
        this['page_size'] = pageSize;
        return this;
    }
    public set pageSize(pageSize: number  | undefined) {
        this['page_size'] = pageSize;
    }
    public get pageSize(): number | undefined {
        return this['page_size'];
    }
    public withAgentName(agentName: string): ListOpsAgentObservationRequest {
        this['agent_name'] = agentName;
        return this;
    }
    public set agentName(agentName: string  | undefined) {
        this['agent_name'] = agentName;
    }
    public get agentName(): string | undefined {
        return this['agent_name'];
    }
    public withAgentType(agentType: ListOpsAgentObservationRequestAgentTypeEnum | string): ListOpsAgentObservationRequest {
        this['agent_type'] = agentType;
        return this;
    }
    public set agentType(agentType: ListOpsAgentObservationRequestAgentTypeEnum | string  | undefined) {
        this['agent_type'] = agentType;
    }
    public get agentType(): ListOpsAgentObservationRequestAgentTypeEnum | string | undefined {
        return this['agent_type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListOpsAgentObservationRequestAgentTypeEnum {
    AGENT = 'agent',
    MULTIAGENTS = 'multiagents',
    WORKFLOW = 'workflow',
    ALL = 'all'
}
