import { CoreAgentItem } from './CoreAgentItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreAgentsResponse extends SdkResponse {
    public items?: Array<CoreAgentItem>;
    public total?: number;
    public constructor() { 
        super();
    }
    public withItems(items: Array<CoreAgentItem>): ListCoreAgentsResponse {
        this['items'] = items;
        return this;
    }
    public withTotal(total: number): ListCoreAgentsResponse {
        this['total'] = total;
        return this;
    }
}