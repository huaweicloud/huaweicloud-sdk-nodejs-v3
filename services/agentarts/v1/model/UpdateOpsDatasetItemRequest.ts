import { UpdateOpsDatasetItemRequestBody } from './UpdateOpsDatasetItemRequestBody';


export class UpdateOpsDatasetItemRequest {
    private 'dataset_id'?: string;
    private 'item_id'?: string;
    public body?: UpdateOpsDatasetItemRequestBody;
    public constructor(datasetId?: string, itemId?: string) { 
        this['dataset_id'] = datasetId;
        this['item_id'] = itemId;
    }
    public withDatasetId(datasetId: string): UpdateOpsDatasetItemRequest {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withItemId(itemId: string): UpdateOpsDatasetItemRequest {
        this['item_id'] = itemId;
        return this;
    }
    public set itemId(itemId: string  | undefined) {
        this['item_id'] = itemId;
    }
    public get itemId(): string | undefined {
        return this['item_id'];
    }
    public withBody(body: UpdateOpsDatasetItemRequestBody): UpdateOpsDatasetItemRequest {
        this['body'] = body;
        return this;
    }
}