import { OpsResourceTagsBatchOptionRequestBody } from './OpsResourceTagsBatchOptionRequestBody';


export class BatchDeleteOpsDatasetTagsRequest {
    private 'dataset_id'?: string;
    public body?: OpsResourceTagsBatchOptionRequestBody;
    public constructor(datasetId?: string) { 
        this['dataset_id'] = datasetId;
    }
    public withDatasetId(datasetId: string): BatchDeleteOpsDatasetTagsRequest {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withBody(body: OpsResourceTagsBatchOptionRequestBody): BatchDeleteOpsDatasetTagsRequest {
        this['body'] = body;
        return this;
    }
}