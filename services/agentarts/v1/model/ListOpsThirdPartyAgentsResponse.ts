import { OpsThirdPartyAgentSummary } from './OpsThirdPartyAgentSummary';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsThirdPartyAgentsResponse extends SdkResponse {
    public total?: number;
    public items?: Array<OpsThirdPartyAgentSummary>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListOpsThirdPartyAgentsResponse {
        this['total'] = total;
        return this;
    }
    public withItems(items: Array<OpsThirdPartyAgentSummary>): ListOpsThirdPartyAgentsResponse {
        this['items'] = items;
        return this;
    }
}