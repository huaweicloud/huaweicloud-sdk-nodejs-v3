
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class GenerateOpsEvaluatorEvaluationStepsResponse extends SdkResponse {
    private 'evaluation_steps'?: Array<string>;
    public constructor() { 
        super();
    }
    public withEvaluationSteps(evaluationSteps: Array<string>): GenerateOpsEvaluatorEvaluationStepsResponse {
        this['evaluation_steps'] = evaluationSteps;
        return this;
    }
    public set evaluationSteps(evaluationSteps: Array<string>  | undefined) {
        this['evaluation_steps'] = evaluationSteps;
    }
    public get evaluationSteps(): Array<string> | undefined {
        return this['evaluation_steps'];
    }
}