import { CoreRunAgentRuntimeBasic } from './CoreRunAgentRuntimeBasic';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreRuntimesResponse extends SdkResponse {
    public total?: number;
    public items?: Array<CoreRunAgentRuntimeBasic>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListCoreRuntimesResponse {
        this['total'] = total;
        return this;
    }
    public withItems(items: Array<CoreRunAgentRuntimeBasic>): ListCoreRuntimesResponse {
        this['items'] = items;
        return this;
    }
}