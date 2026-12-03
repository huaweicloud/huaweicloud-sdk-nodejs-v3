import { OpsFineGrainedEvalFieldKV } from './OpsFineGrainedEvalFieldKV';
import { OpsFineGrainedEvaluationObjectConfig } from './OpsFineGrainedEvaluationObjectConfig';


export class OpsFineGrainedEvaluationData {
    public items?: Array<Array<OpsFineGrainedEvalFieldKV>>;
    private 'evaluation_object_config'?: OpsFineGrainedEvaluationObjectConfig;
    private 'agent_output_variable'?: string;
    private 'trace_ids'?: Array<string>;
    public constructor() { 
    }
    public withItems(items: Array<Array<OpsFineGrainedEvalFieldKV>>): OpsFineGrainedEvaluationData {
        this['items'] = items;
        return this;
    }
    public withEvaluationObjectConfig(evaluationObjectConfig: OpsFineGrainedEvaluationObjectConfig): OpsFineGrainedEvaluationData {
        this['evaluation_object_config'] = evaluationObjectConfig;
        return this;
    }
    public set evaluationObjectConfig(evaluationObjectConfig: OpsFineGrainedEvaluationObjectConfig  | undefined) {
        this['evaluation_object_config'] = evaluationObjectConfig;
    }
    public get evaluationObjectConfig(): OpsFineGrainedEvaluationObjectConfig | undefined {
        return this['evaluation_object_config'];
    }
    public withAgentOutputVariable(agentOutputVariable: string): OpsFineGrainedEvaluationData {
        this['agent_output_variable'] = agentOutputVariable;
        return this;
    }
    public set agentOutputVariable(agentOutputVariable: string  | undefined) {
        this['agent_output_variable'] = agentOutputVariable;
    }
    public get agentOutputVariable(): string | undefined {
        return this['agent_output_variable'];
    }
    public withTraceIds(traceIds: Array<string>): OpsFineGrainedEvaluationData {
        this['trace_ids'] = traceIds;
        return this;
    }
    public set traceIds(traceIds: Array<string>  | undefined) {
        this['trace_ids'] = traceIds;
    }
    public get traceIds(): Array<string> | undefined {
        return this['trace_ids'];
    }
}