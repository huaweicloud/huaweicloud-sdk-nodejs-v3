import { GenerateOpsEvaluatorEvaluationStepsRequestBody } from './GenerateOpsEvaluatorEvaluationStepsRequestBody';


export class GenerateOpsEvaluatorEvaluationStepsRequest {
    public body?: GenerateOpsEvaluatorEvaluationStepsRequestBody;
    public constructor() { 
    }
    public withBody(body: GenerateOpsEvaluatorEvaluationStepsRequestBody): GenerateOpsEvaluatorEvaluationStepsRequest {
        this['body'] = body;
        return this;
    }
}