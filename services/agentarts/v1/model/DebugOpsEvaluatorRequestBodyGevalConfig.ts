import { DebugOpsEvaluatorRequestBodyGevalConfigRubric } from './DebugOpsEvaluatorRequestBodyGevalConfigRubric';
import { EvaluationOpsLLMConfig } from './EvaluationOpsLLMConfig';


export class DebugOpsEvaluatorRequestBodyGevalConfig {
    public criteria?: string;
    private 'evaluation_steps'?: Array<string>;
    public rubric?: Array<DebugOpsEvaluatorRequestBodyGevalConfigRubric>;
    private 'model_config'?: EvaluationOpsLLMConfig;
    public constructor(criteria?: string, modelConfig?: EvaluationOpsLLMConfig) { 
        this['criteria'] = criteria;
        this['model_config'] = modelConfig;
    }
    public withCriteria(criteria: string): DebugOpsEvaluatorRequestBodyGevalConfig {
        this['criteria'] = criteria;
        return this;
    }
    public withEvaluationSteps(evaluationSteps: Array<string>): DebugOpsEvaluatorRequestBodyGevalConfig {
        this['evaluation_steps'] = evaluationSteps;
        return this;
    }
    public set evaluationSteps(evaluationSteps: Array<string>  | undefined) {
        this['evaluation_steps'] = evaluationSteps;
    }
    public get evaluationSteps(): Array<string> | undefined {
        return this['evaluation_steps'];
    }
    public withRubric(rubric: Array<DebugOpsEvaluatorRequestBodyGevalConfigRubric>): DebugOpsEvaluatorRequestBodyGevalConfig {
        this['rubric'] = rubric;
        return this;
    }
    public withModelConfig(modelConfig: EvaluationOpsLLMConfig): DebugOpsEvaluatorRequestBodyGevalConfig {
        this['model_config'] = modelConfig;
        return this;
    }
    public set modelConfig(modelConfig: EvaluationOpsLLMConfig  | undefined) {
        this['model_config'] = modelConfig;
    }
    public get modelConfig(): EvaluationOpsLLMConfig | undefined {
        return this['model_config'];
    }
}