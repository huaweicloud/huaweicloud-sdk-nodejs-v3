import { CoreGatewayTarget } from './CoreGatewayTarget';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateCoreGatewayTargetResponse extends SdkResponse {
    public target?: CoreGatewayTarget;
    public constructor() { 
        super();
    }
    public withTarget(target: CoreGatewayTarget): UpdateCoreGatewayTargetResponse {
        this['target'] = target;
        return this;
    }
}