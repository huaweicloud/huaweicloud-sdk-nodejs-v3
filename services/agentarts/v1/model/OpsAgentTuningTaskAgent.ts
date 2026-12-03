

export class OpsAgentTuningTaskAgent {
    public type?: OpsAgentTuningTaskAgentTypeEnum | string;
    public id?: string;
    public constructor(type?: string, id?: string) { 
        this['type'] = type;
        this['id'] = id;
    }
    public withType(type: OpsAgentTuningTaskAgentTypeEnum | string): OpsAgentTuningTaskAgent {
        this['type'] = type;
        return this;
    }
    public withId(id: string): OpsAgentTuningTaskAgent {
        this['id'] = id;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsAgentTuningTaskAgentTypeEnum {
    AGENT = 'agent',
    WORKFLOW = 'workflow',
    AGENTRUN = 'agentrun',
    THIRD_PARTY = 'third_party'
}
