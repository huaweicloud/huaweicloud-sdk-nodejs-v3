import { AgentVersionItem } from './AgentVersionItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreAgentVersionsResponse extends SdkResponse {
    public items?: Array<AgentVersionItem>;
    public total?: number;
    public constructor() { 
        super();
    }
    public withItems(items: Array<AgentVersionItem>): ListCoreAgentVersionsResponse {
        this['items'] = items;
        return this;
    }
    public withTotal(total: number): ListCoreAgentVersionsResponse {
        this['total'] = total;
        return this;
    }
}