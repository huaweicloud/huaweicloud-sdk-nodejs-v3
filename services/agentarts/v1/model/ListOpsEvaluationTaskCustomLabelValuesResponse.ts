import { OpsTaskCustomLabelValue } from './OpsTaskCustomLabelValue';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsEvaluationTaskCustomLabelValuesResponse extends SdkResponse {
    public msg?: string;
    public code?: number;
    public data?: Array<OpsTaskCustomLabelValue>;
    public total?: number;
    public constructor() { 
        super();
    }
    public withMsg(msg: string): ListOpsEvaluationTaskCustomLabelValuesResponse {
        this['msg'] = msg;
        return this;
    }
    public withCode(code: number): ListOpsEvaluationTaskCustomLabelValuesResponse {
        this['code'] = code;
        return this;
    }
    public withData(data: Array<OpsTaskCustomLabelValue>): ListOpsEvaluationTaskCustomLabelValuesResponse {
        this['data'] = data;
        return this;
    }
    public withTotal(total: number): ListOpsEvaluationTaskCustomLabelValuesResponse {
        this['total'] = total;
        return this;
    }
}