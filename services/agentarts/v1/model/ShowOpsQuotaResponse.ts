import { QuotaItem } from './QuotaItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsQuotaResponse extends SdkResponse {
    public quotas?: Array<QuotaItem>;
    public constructor() { 
        super();
    }
    public withQuotas(quotas: Array<QuotaItem>): ShowOpsQuotaResponse {
        this['quotas'] = quotas;
        return this;
    }
}