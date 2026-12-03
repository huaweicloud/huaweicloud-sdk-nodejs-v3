

export class OpsAnalysisTaskAgent {
    public type?: OpsAnalysisTaskAgentTypeEnum | string;
    public id?: string;
    public constructor(type?: string, id?: string) { 
        this['type'] = type;
        this['id'] = id;
    }
    public withType(type: OpsAnalysisTaskAgentTypeEnum | string): OpsAnalysisTaskAgent {
        this['type'] = type;
        return this;
    }
    public withId(id: string): OpsAnalysisTaskAgent {
        this['id'] = id;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsAnalysisTaskAgentTypeEnum {
    AGENT = 'agent',
    WORKFLOW = 'workflow',
    AGENTRUN = 'agentrun',
    THIRD_PARTY = 'third_party'
}
