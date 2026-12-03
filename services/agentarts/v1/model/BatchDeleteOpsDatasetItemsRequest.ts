import { BatchDeleteOpsDatasetItemsRequestBody } from './BatchDeleteOpsDatasetItemsRequestBody';


export class BatchDeleteOpsDatasetItemsRequest {
    private 'dataset_id'?: string;
    public body?: BatchDeleteOpsDatasetItemsRequestBody;
    public constructor(datasetId?: string) { 
        this['dataset_id'] = datasetId;
    }
    public withDatasetId(datasetId: string): BatchDeleteOpsDatasetItemsRequest {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withBody(body: BatchDeleteOpsDatasetItemsRequestBody): BatchDeleteOpsDatasetItemsRequest {
        this['body'] = body;
        return this;
    }
}