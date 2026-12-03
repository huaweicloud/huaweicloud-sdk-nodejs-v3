import { OpsEvolutionQuota } from './OpsEvolutionQuota';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsEvolutionQuotasResponse extends SdkResponse {
    public quotas?: Array<OpsEvolutionQuota>;
    public constructor() { 
        super();
    }
    public withQuotas(quotas: Array<OpsEvolutionQuota>): ListOpsEvolutionQuotasResponse {
        this['quotas'] = quotas;
        return this;
    }
}