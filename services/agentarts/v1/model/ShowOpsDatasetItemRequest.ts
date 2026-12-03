

export class ShowOpsDatasetItemRequest {
    private 'dataset_id'?: string;
    private 'item_id'?: string;
    public constructor(datasetId?: string, itemId?: string) { 
        this['dataset_id'] = datasetId;
        this['item_id'] = itemId;
    }
    public withDatasetId(datasetId: string): ShowOpsDatasetItemRequest {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withItemId(itemId: string): ShowOpsDatasetItemRequest {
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