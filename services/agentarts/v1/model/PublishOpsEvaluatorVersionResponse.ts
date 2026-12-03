
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class PublishOpsEvaluatorVersionResponse extends SdkResponse {
    public version?: string;
    public constructor() { 
        super();
    }
    public withVersion(version: string): PublishOpsEvaluatorVersionResponse {
        this['version'] = version;
        return this;
    }
}