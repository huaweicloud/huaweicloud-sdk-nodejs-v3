import { CoreRunRuntimeEndpoint } from './CoreRunRuntimeEndpoint';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreRuntimeEndpointsResponse extends SdkResponse {
    public total?: number;
    public items?: Array<CoreRunRuntimeEndpoint>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListCoreRuntimeEndpointsResponse {
        this['total'] = total;
        return this;
    }
    public withItems(items: Array<CoreRunRuntimeEndpoint>): ListCoreRuntimeEndpointsResponse {
        this['items'] = items;
        return this;
    }
}