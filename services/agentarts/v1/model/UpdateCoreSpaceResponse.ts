import { CoreSpace } from './CoreSpace';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateCoreSpaceResponse extends SdkResponse {
    public body?: CoreSpace;
    public constructor() { 
        super();
    }
    public withBody(body: CoreSpace): UpdateCoreSpaceResponse {
        this['body'] = body;
        return this;
    }
}