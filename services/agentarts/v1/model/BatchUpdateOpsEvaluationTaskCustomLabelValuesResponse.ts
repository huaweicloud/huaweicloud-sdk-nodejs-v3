
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class BatchUpdateOpsEvaluationTaskCustomLabelValuesResponse extends SdkResponse {
    public msg?: string;
    public code?: number;
    public constructor() { 
        super();
    }
    public withMsg(msg: string): BatchUpdateOpsEvaluationTaskCustomLabelValuesResponse {
        this['msg'] = msg;
        return this;
    }
    public withCode(code: number): BatchUpdateOpsEvaluationTaskCustomLabelValuesResponse {
        this['code'] = code;
        return this;
    }
}