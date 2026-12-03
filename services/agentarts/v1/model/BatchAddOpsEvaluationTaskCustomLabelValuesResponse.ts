import { BatchTagValueMsg } from './BatchTagValueMsg';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class BatchAddOpsEvaluationTaskCustomLabelValuesResponse extends SdkResponse {
    public msg?: string;
    public code?: string;
    public constructor() { 
        super();
    }
    public withMsg(msg: string): BatchAddOpsEvaluationTaskCustomLabelValuesResponse {
        this['msg'] = msg;
        return this;
    }
    public withCode(code: string): BatchAddOpsEvaluationTaskCustomLabelValuesResponse {
        this['code'] = code;
        return this;
    }
}