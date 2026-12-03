
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class BatchAddOpsEvaluationTaskCustomLabelsResponse extends SdkResponse {
    public msg?: string;
    public code?: number;
    public constructor() { 
        super();
    }
    public withMsg(msg: string): BatchAddOpsEvaluationTaskCustomLabelsResponse {
        this['msg'] = msg;
        return this;
    }
    public withCode(code: number): BatchAddOpsEvaluationTaskCustomLabelsResponse {
        this['code'] = code;
        return this;
    }
}