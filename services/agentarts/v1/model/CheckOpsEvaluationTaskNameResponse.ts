
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CheckOpsEvaluationTaskNameResponse extends SdkResponse {
    public data?: boolean;
    public constructor() { 
        super();
    }
    public withData(data: boolean): CheckOpsEvaluationTaskNameResponse {
        this['data'] = data;
        return this;
    }
}