import { OpsTaskCustomLabel } from './OpsTaskCustomLabel';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsEvaluationTaskCustomLabelsResponse extends SdkResponse {
    public msg?: string;
    public code?: number;
    public data?: Array<OpsTaskCustomLabel>;
    public total?: number;
    public constructor() { 
        super();
    }
    public withMsg(msg: string): ListOpsEvaluationTaskCustomLabelsResponse {
        this['msg'] = msg;
        return this;
    }
    public withCode(code: number): ListOpsEvaluationTaskCustomLabelsResponse {
        this['code'] = code;
        return this;
    }
    public withData(data: Array<OpsTaskCustomLabel>): ListOpsEvaluationTaskCustomLabelsResponse {
        this['data'] = data;
        return this;
    }
    public withTotal(total: number): ListOpsEvaluationTaskCustomLabelsResponse {
        this['total'] = total;
        return this;
    }
}