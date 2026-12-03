import { CoreSpaceMemoryStrategy } from './CoreSpaceMemoryStrategy';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateCoreSpaceCustomizedStrategyResponse extends SdkResponse {
    public body?: CoreSpaceMemoryStrategy;
    public constructor() { 
        super();
    }
    public withBody(body: CoreSpaceMemoryStrategy): CreateCoreSpaceCustomizedStrategyResponse {
        this['body'] = body;
        return this;
    }
}