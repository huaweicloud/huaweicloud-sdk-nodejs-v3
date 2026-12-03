

export class BatchDeleteOpsDatasetItemsRequestBody {
    private 'item_ids'?: Array<string>;
    public constructor(itemIds?: Array<string>) { 
        this['item_ids'] = itemIds;
    }
    public withItemIds(itemIds: Array<string>): BatchDeleteOpsDatasetItemsRequestBody {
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