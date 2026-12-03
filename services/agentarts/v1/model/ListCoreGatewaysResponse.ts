import { CoreGatewaySummary } from './CoreGatewaySummary';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreGatewaysResponse extends SdkResponse {
    public gateways?: Array<CoreGatewaySummary>;
    public size?: number;
    public total?: number;
    public constructor() { 
        super();
    }
    public withGateways(gateways: Array<CoreGatewaySummary>): ListCoreGatewaysResponse {
        this['gateways'] = gateways;
        return this;
    }
    public withSize(size: number): ListCoreGatewaysResponse {
        this['size'] = size;
        return this;
    }
    public withTotal(total: number): ListCoreGatewaysResponse {
        this['total'] = total;
        return this;
    }
}