import { OpsItemDetail } from './OpsItemDetail';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsDatasetItemsResponse extends SdkResponse {
    public items?: Array<OpsItemDetail>;
    public total?: number;
    public constructor() { 
        super();
    }
    public withItems(items: Array<OpsItemDetail>): ListOpsDatasetItemsResponse {
        this['items'] = items;
        return this;
    }
    public withTotal(total: number): ListOpsDatasetItemsResponse {
        this['total'] = total;
        return this;
    }
}