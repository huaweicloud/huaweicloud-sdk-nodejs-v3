import { CoreSpaceMemoryStrategy } from './CoreSpaceMemoryStrategy';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateCoreSpaceCustomizedStrategyResponse extends SdkResponse {
    public body?: CoreSpaceMemoryStrategy;
    public constructor() { 
        super();
    }
    public withBody(body: CoreSpaceMemoryStrategy): UpdateCoreSpaceCustomizedStrategyResponse {
        this['body'] = body;
        return this;
    }
}