
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class DeleteUpgradeRecordDetailsResponse extends SdkResponse {
    public body?: object;
    public constructor() { 
        super();
    }
    public withBody(body: object): DeleteUpgradeRecordDetailsResponse {
        this['body'] = body;
        return this;
    }
}