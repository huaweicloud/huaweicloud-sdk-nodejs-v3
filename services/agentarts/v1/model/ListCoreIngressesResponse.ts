import { CoreIngressResponse } from './CoreIngressResponse';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreIngressesResponse extends SdkResponse {
    public total?: number;
    public items?: Array<CoreIngressResponse>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListCoreIngressesResponse {
        this['total'] = total;
        return this;
    }
    public withItems(items: Array<CoreIngressResponse>): ListCoreIngressesResponse {
        this['items'] = items;
        return this;
    }
}