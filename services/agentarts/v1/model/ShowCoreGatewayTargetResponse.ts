import { CoreGatewayTarget } from './CoreGatewayTarget';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCoreGatewayTargetResponse extends SdkResponse {
    public target?: CoreGatewayTarget;
    public constructor() { 
        super();
    }
    public withTarget(target: CoreGatewayTarget): ShowCoreGatewayTargetResponse {
        this['target'] = target;
        return this;
    }
}