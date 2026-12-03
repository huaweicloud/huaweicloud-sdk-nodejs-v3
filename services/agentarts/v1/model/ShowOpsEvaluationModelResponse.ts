import { Model } from './Model';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsEvaluationModelResponse extends SdkResponse {
    public msg?: string;
    public code?: number;
    public model?: Model;
    public constructor() { 
        super();
    }
    public withMsg(msg: string): ShowOpsEvaluationModelResponse {
        this['msg'] = msg;
        return this;
    }
    public withCode(code: number): ShowOpsEvaluationModelResponse {
        this['code'] = code;
        return this;
    }
    public withModel(model: Model): ShowOpsEvaluationModelResponse {
        this['model'] = model;
        return this;
    }
}