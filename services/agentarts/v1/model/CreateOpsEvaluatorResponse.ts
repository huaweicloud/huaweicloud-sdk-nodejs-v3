
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateOpsEvaluatorResponse extends SdkResponse {
    private 'evaluator_id'?: string;
    public constructor() { 
        super();
    }
    public withEvaluatorId(evaluatorId: string): CreateOpsEvaluatorResponse {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
}