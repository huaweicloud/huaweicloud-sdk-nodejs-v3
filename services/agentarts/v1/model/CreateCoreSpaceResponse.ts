import { CoreSpace } from './CoreSpace';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateCoreSpaceResponse extends SdkResponse {
    public body?: CoreSpace;
    public constructor() { 
        super();
    }
    public withBody(body: CoreSpace): CreateCoreSpaceResponse {
        this['body'] = body;
        return this;
    }
}