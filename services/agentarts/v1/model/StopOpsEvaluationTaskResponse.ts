
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class StopOpsEvaluationTaskResponse extends SdkResponse {
    public data?: string;
    public constructor() { 
        super();
    }
    public withData(data: string): StopOpsEvaluationTaskResponse {
        this['data'] = data;
        return this;
    }
}