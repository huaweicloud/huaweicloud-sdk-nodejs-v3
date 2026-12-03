import { CoreGatewayQuota } from './CoreGatewayQuota';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreGatewayQuotasResponse extends SdkResponse {
    public quotas?: Array<CoreGatewayQuota>;
    public size?: number;
    public total?: number;
    public constructor() { 
        super();
    }
    public withQuotas(quotas: Array<CoreGatewayQuota>): ListCoreGatewayQuotasResponse {
        this['quotas'] = quotas;
        return this;
    }
    public withSize(size: number): ListCoreGatewayQuotasResponse {
        this['size'] = size;
        return this;
    }
    public withTotal(total: number): ListCoreGatewayQuotasResponse {
        this['total'] = total;
        return this;
    }
}