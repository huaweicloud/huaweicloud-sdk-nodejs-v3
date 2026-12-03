
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateOpsDatasetItemResponse extends SdkResponse {
    private 'item_id'?: string;
    public constructor() { 
        super();
    }
    public withItemId(itemId: string): UpdateOpsDatasetItemResponse {
        this['item_id'] = itemId;
        return this;
    }
    public set itemId(itemId: string  | undefined) {
        this['item_id'] = itemId;
    }
    public get itemId(): string | undefined {
        return this['item_id'];
    }
}