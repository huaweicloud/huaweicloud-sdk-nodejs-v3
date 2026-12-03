import { CoreIngressNetworkItem } from './CoreIngressNetworkItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreIngressNetworksResponse extends SdkResponse {
    public total?: number;
    public items?: Array<CoreIngressNetworkItem>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListCoreIngressNetworksResponse {
        this['total'] = total;
        return this;
    }
    public withItems(items: Array<CoreIngressNetworkItem>): ListCoreIngressNetworksResponse {
        this['items'] = items;
        return this;
    }
}