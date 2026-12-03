import { CoreGatewayTargetSummary } from './CoreGatewayTargetSummary';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreGatewayTargetsResponse extends SdkResponse {
    public targets?: Array<CoreGatewayTargetSummary>;
    public size?: number;
    public total?: number;
    public constructor() { 
        super();
    }
    public withTargets(targets: Array<CoreGatewayTargetSummary>): ListCoreGatewayTargetsResponse {
        this['targets'] = targets;
        return this;
    }
    public withSize(size: number): ListCoreGatewayTargetsResponse {
        this['size'] = size;
        return this;
    }
    public withTotal(total: number): ListCoreGatewayTargetsResponse {
        this['total'] = total;
        return this;
    }
}