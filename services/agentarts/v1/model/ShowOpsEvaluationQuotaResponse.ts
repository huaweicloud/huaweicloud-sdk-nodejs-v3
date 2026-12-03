import { OpsEvaluationQuotaResponse } from './OpsEvaluationQuotaResponse';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsEvaluationQuotaResponse extends SdkResponse {
    public body?: Array<OpsEvaluationQuotaResponse>;
    public constructor() { 
        super();
    }
    public withBody(body: Array<OpsEvaluationQuotaResponse>): ShowOpsEvaluationQuotaResponse {
        this['body'] = body;
        return this;
    }
}