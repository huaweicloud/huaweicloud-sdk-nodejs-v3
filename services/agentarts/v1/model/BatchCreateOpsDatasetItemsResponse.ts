
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class BatchCreateOpsDatasetItemsResponse extends SdkResponse {
    private 'item_ids'?: Array<string>;
    public constructor() { 
        super();
    }
    public withItemIds(itemIds: Array<string>): BatchCreateOpsDatasetItemsResponse {
        this['item_ids'] = itemIds;
        return this;
    }
    public set itemIds(itemIds: Array<string>  | undefined) {
        this['item_ids'] = itemIds;
    }
    public get itemIds(): Array<string> | undefined {
        return this['item_ids'];
    }
}