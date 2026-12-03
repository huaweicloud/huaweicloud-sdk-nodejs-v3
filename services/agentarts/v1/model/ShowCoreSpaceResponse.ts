import { CoreSpace } from './CoreSpace';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCoreSpaceResponse extends SdkResponse {
    public body?: CoreSpace;
    public constructor() { 
        super();
    }
    public withBody(body: CoreSpace): ShowCoreSpaceResponse {
        this['body'] = body;
        return this;
    }
}