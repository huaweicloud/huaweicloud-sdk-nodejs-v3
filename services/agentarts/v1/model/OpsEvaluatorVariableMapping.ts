

export class OpsEvaluatorVariableMapping {
    public source?: OpsEvaluatorVariableMappingSourceEnum | string;
    private 'field_name'?: string;
    public constructor(source?: string) { 
        this['source'] = source;
    }
    public withSource(source: OpsEvaluatorVariableMappingSourceEnum | string): OpsEvaluatorVariableMapping {
        this['source'] = source;
        return this;
    }
    public withFieldName(fieldName: string): OpsEvaluatorVariableMapping {
        this['field_name'] = fieldName;
        return this;
    }
    public set fieldName(fieldName: string  | undefined) {
        this['field_name'] = fieldName;
    }
    public get fieldName(): string | undefined {
        return this['field_name'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsEvaluatorVariableMappingSourceEnum {
    DATASET = 'dataset',
    AGENT_OUTPUT = 'agent_output'
}
