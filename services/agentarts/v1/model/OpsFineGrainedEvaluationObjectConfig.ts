import { OpsFineGrainedEvaluationObjectConfigInputsMapping } from './OpsFineGrainedEvaluationObjectConfigInputsMapping';


export class OpsFineGrainedEvaluationObjectConfig {
    public id?: string;
    public type?: OpsFineGrainedEvaluationObjectConfigTypeEnum | string;
    public name?: string;
    public version?: string;
    private 'inputs_mapping'?: OpsFineGrainedEvaluationObjectConfigInputsMapping;
    public constructor(id?: string, type?: string, name?: string, version?: string) { 
        this['id'] = id;
        this['type'] = type;
        this['name'] = name;
        this['version'] = version;
    }
    public withId(id: string): OpsFineGrainedEvaluationObjectConfig {
        this['id'] = id;
        return this;
    }
    public withType(type: OpsFineGrainedEvaluationObjectConfigTypeEnum | string): OpsFineGrainedEvaluationObjectConfig {
        this['type'] = type;
        return this;
    }
    public withName(name: string): OpsFineGrainedEvaluationObjectConfig {
        this['name'] = name;
        return this;
    }
    public withVersion(version: string): OpsFineGrainedEvaluationObjectConfig {
        this['version'] = version;
        return this;
    }
    public withInputsMapping(inputsMapping: OpsFineGrainedEvaluationObjectConfigInputsMapping): OpsFineGrainedEvaluationObjectConfig {
        this['inputs_mapping'] = inputsMapping;
        return this;
    }
    public set inputsMapping(inputsMapping: OpsFineGrainedEvaluationObjectConfigInputsMapping  | undefined) {
        this['inputs_mapping'] = inputsMapping;
    }
    public get inputsMapping(): OpsFineGrainedEvaluationObjectConfigInputsMapping | undefined {
        return this['inputs_mapping'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsFineGrainedEvaluationObjectConfigTypeEnum {
    WORKFLOW = 'WORKFLOW',
    AGENT = 'AGENT',
    MULTI_AGENT = 'MULTI_AGENT'
}
