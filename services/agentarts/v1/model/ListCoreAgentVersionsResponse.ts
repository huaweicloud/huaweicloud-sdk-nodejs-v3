import { CoreAgentVersionItem } from './CoreAgentVersionItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreAgentVersionsResponse extends SdkResponse {
    public items?: Array<CoreAgentVersionItem>;
    public total?: number;
    public constructor() { 
        super();
    }
    public withItems(items: Array<CoreAgentVersionItem>): ListCoreAgentVersionsResponse {
        this['items'] = items;
        return this;
    }
    public withTotal(total: number): ListCoreAgentVersionsResponse {
        this['total'] = total;
        return this;
    }
}