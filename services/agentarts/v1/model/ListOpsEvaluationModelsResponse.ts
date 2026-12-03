import { ListOpsEvaluatorModelsResponseBodyModels } from './ListOpsEvaluatorModelsResponseBodyModels';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsEvaluationModelsResponse extends SdkResponse {
    public code?: number;
    public msg?: string;
    public models?: Array<ListOpsEvaluatorModelsResponseBodyModels>;
    public constructor() { 
        super();
    }
    public withCode(code: number): ListOpsEvaluationModelsResponse {
        this['code'] = code;
        return this;
    }
    public withMsg(msg: string): ListOpsEvaluationModelsResponse {
        this['msg'] = msg;
        return this;
    }
    public withModels(models: Array<ListOpsEvaluatorModelsResponseBodyModels>): ListOpsEvaluationModelsResponse {
        this['models'] = models;
        return this;
    }
}