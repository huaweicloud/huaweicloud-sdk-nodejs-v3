

export class OpsTuningTargetAgent {
    public type?: OpsTuningTargetAgentTypeEnum | string;
    public id?: string;
    public version?: string;
    private 'node_type'?: OpsTuningTargetAgentNodeTypeEnum | string;
    private 'node_id'?: string;
    public constructor(type?: string, id?: string) { 
        this['type'] = type;
        this['id'] = id;
    }
    public withType(type: OpsTuningTargetAgentTypeEnum | string): OpsTuningTargetAgent {
        this['type'] = type;
        return this;
    }
    public withId(id: string): OpsTuningTargetAgent {
        this['id'] = id;
        return this;
    }
    public withVersion(version: string): OpsTuningTargetAgent {
        this['version'] = version;
        return this;
    }
    public withNodeType(nodeType: OpsTuningTargetAgentNodeTypeEnum | string): OpsTuningTargetAgent {
        this['node_type'] = nodeType;
        return this;
    }
    public set nodeType(nodeType: OpsTuningTargetAgentNodeTypeEnum | string  | undefined) {
        this['node_type'] = nodeType;
    }
    public get nodeType(): OpsTuningTargetAgentNodeTypeEnum | string | undefined {
        return this['node_type'];
    }
    public withNodeId(nodeId: string): OpsTuningTargetAgent {
        this['node_id'] = nodeId;
        return this;
    }
    public set nodeId(nodeId: string  | undefined) {
        this['node_id'] = nodeId;
    }
    public get nodeId(): string | undefined {
        return this['node_id'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsTuningTargetAgentTypeEnum {
    AGENT = 'agent',
    WORKFLOW = 'workflow'
}
/**
    * @export
    * @enum {string}
    */
export enum OpsTuningTargetAgentNodeTypeEnum {
    INTENT_DETECTION = 'intent_detection',
    LLM = 'llm'
}
