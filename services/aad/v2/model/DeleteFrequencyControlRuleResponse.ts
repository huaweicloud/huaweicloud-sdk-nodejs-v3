
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class DeleteFrequencyControlRuleResponse extends SdkResponse {
    public body?: object;
    public constructor() { 
        super();
    }
    public withBody(body: object): DeleteFrequencyControlRuleResponse {
        this['body'] = body;
        return this;
    }
}