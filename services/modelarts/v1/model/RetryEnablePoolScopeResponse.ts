
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class RetryEnablePoolScopeResponse extends SdkResponse {
    public body?: object;
    public constructor() { 
        super();
    }
    public withBody(body: object): RetryEnablePoolScopeResponse {
        this['body'] = body;
        return this;
    }
}