import { GenerateOpsEvaluatorEvaluationStepsRequestBodyModelConfig } from './GenerateOpsEvaluatorEvaluationStepsRequestBodyModelConfig';


export class GenerateOpsEvaluatorEvaluationStepsRequestBody {
    public criteria?: string;
    public language?: string;
    private 'model_config'?: GenerateOpsEvaluatorEvaluationStepsRequestBodyModelConfig;
    public constructor(criteria?: string) { 
        this['criteria'] = criteria;
    }
    public withCriteria(criteria: string): GenerateOpsEvaluatorEvaluationStepsRequestBody {
        this['criteria'] = criteria;
        return this;
    }
    public withLanguage(language: string): GenerateOpsEvaluatorEvaluationStepsRequestBody {
        this['language'] = language;
        return this;
    }
    public withModelConfig(modelConfig: GenerateOpsEvaluatorEvaluationStepsRequestBodyModelConfig): GenerateOpsEvaluatorEvaluationStepsRequestBody {
        this['model_config'] = modelConfig;
        return this;
    }
    public set modelConfig(modelConfig: GenerateOpsEvaluatorEvaluationStepsRequestBodyModelConfig  | undefined) {
        this['model_config'] = modelConfig;
    }
    public get modelConfig(): GenerateOpsEvaluatorEvaluationStepsRequestBodyModelConfig | undefined {
        return this['model_config'];
    }
}