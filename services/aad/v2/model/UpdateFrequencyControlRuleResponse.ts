
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateFrequencyControlRuleResponse extends SdkResponse {
    public body?: object;
    public constructor() { 
        super();
    }
    public withBody(body: object): UpdateFrequencyControlRuleResponse {
        this['body'] = body;
        return this;
    }
}