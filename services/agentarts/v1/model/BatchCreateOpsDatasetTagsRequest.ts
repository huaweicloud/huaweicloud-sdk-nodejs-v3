import { OpsResourceTagsBatchOptionRequestBody } from './OpsResourceTagsBatchOptionRequestBody';


export class BatchCreateOpsDatasetTagsRequest {
    private 'dataset_id'?: string;
    public body?: OpsResourceTagsBatchOptionRequestBody;
    public constructor(datasetId?: string) { 
        this['dataset_id'] = datasetId;
    }
    public withDatasetId(datasetId: string): BatchCreateOpsDatasetTagsRequest {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withBody(body: OpsResourceTagsBatchOptionRequestBody): BatchCreateOpsDatasetTagsRequest {
        this['body'] = body;
        return this;
    }
}