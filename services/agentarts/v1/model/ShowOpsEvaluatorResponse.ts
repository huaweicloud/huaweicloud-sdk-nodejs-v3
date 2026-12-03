import { OpsListEvaluatorsInfo } from './OpsListEvaluatorsInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsEvaluatorResponse extends SdkResponse {
    public evaluator?: OpsListEvaluatorsInfo;
    public constructor() { 
        super();
    }
    public withEvaluator(evaluator: OpsListEvaluatorsInfo): ShowOpsEvaluatorResponse {
        this['evaluator'] = evaluator;
        return this;
    }
}