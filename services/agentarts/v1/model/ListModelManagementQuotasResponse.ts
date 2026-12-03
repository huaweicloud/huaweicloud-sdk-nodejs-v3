import { ModelManagementQuota } from './ModelManagementQuota';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListModelManagementQuotasResponse extends SdkResponse {
    public quotas?: Array<ModelManagementQuota>;
    public size?: number;
    public total?: number;
    public constructor() { 
        super();
    }
    public withQuotas(quotas: Array<ModelManagementQuota>): ListModelManagementQuotasResponse {
        this['quotas'] = quotas;
        return this;
    }
    public withSize(size: number): ListModelManagementQuotasResponse {
        this['size'] = size;
        return this;
    }
    public withTotal(total: number): ListModelManagementQuotasResponse {
        this['total'] = total;
        return this;
    }
}