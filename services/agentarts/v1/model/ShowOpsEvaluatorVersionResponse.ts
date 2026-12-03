import { OpsListEvaluatorsInfo } from './OpsListEvaluatorsInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsEvaluatorVersionResponse extends SdkResponse {
    public evaluator?: OpsListEvaluatorsInfo;
    public constructor() { 
        super();
    }
    public withEvaluator(evaluator: OpsListEvaluatorsInfo): ShowOpsEvaluatorVersionResponse {
        this['evaluator'] = evaluator;
        return this;
    }
}