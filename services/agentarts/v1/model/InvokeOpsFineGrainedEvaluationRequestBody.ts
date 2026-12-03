import { OpsFineGrainedEvaluationData } from './OpsFineGrainedEvaluationData';


export class InvokeOpsFineGrainedEvaluationRequestBody {
    public scenario?: InvokeOpsFineGrainedEvaluationRequestBodyScenarioEnum | string;
    private 'evaluator_version'?: string;
    public data?: OpsFineGrainedEvaluationData;
    public stream?: boolean;
    public constructor(scenario?: string, evaluatorVersion?: string, data?: OpsFineGrainedEvaluationData) { 
        this['scenario'] = scenario;
        this['evaluator_version'] = evaluatorVersion;
        this['data'] = data;
    }
    public withScenario(scenario: InvokeOpsFineGrainedEvaluationRequestBodyScenarioEnum | string): InvokeOpsFineGrainedEvaluationRequestBody {
        this['scenario'] = scenario;
        return this;
    }
    public withEvaluatorVersion(evaluatorVersion: string): InvokeOpsFineGrainedEvaluationRequestBody {
        this['evaluator_version'] = evaluatorVersion;
        return this;
    }
    public set evaluatorVersion(evaluatorVersion: string  | undefined) {
        this['evaluator_version'] = evaluatorVersion;
    }
    public get evaluatorVersion(): string | undefined {
        return this['evaluator_version'];
    }
    public withData(data: OpsFineGrainedEvaluationData): InvokeOpsFineGrainedEvaluationRequestBody {
        this['data'] = data;
        return this;
    }
    public withStream(stream: boolean): InvokeOpsFineGrainedEvaluationRequestBody {
        this['stream'] = stream;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum InvokeOpsFineGrainedEvaluationRequestBodyScenarioEnum {
    DATASET = 'dataset',
    AGENT = 'agent',
    TRACE = 'trace'
}
