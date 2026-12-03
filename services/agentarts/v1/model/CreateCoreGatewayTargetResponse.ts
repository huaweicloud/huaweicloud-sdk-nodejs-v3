import { CoreGatewayTarget } from './CoreGatewayTarget';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateCoreGatewayTargetResponse extends SdkResponse {
    public target?: CoreGatewayTarget;
    public constructor() { 
        super();
    }
    public withTarget(target: CoreGatewayTarget): CreateCoreGatewayTargetResponse {
        this['target'] = target;
        return this;
    }
}