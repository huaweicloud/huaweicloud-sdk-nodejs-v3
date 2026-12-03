import { BatchCreateOpsDatasetItemsRequestBody } from './BatchCreateOpsDatasetItemsRequestBody';


export class BatchCreateOpsDatasetItemsRequest {
    private 'dataset_id'?: string;
    private 'source_version_id'?: string;
    public overwrite?: boolean;
    public body?: BatchCreateOpsDatasetItemsRequestBody;
    public constructor(datasetId?: string) { 
        this['dataset_id'] = datasetId;
    }
    public withDatasetId(datasetId: string): BatchCreateOpsDatasetItemsRequest {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withSourceVersionId(sourceVersionId: string): BatchCreateOpsDatasetItemsRequest {
        this['source_version_id'] = sourceVersionId;
        return this;
    }
    public set sourceVersionId(sourceVersionId: string  | undefined) {
        this['source_version_id'] = sourceVersionId;
    }
    public get sourceVersionId(): string | undefined {
        return this['source_version_id'];
    }
    public withOverwrite(overwrite: boolean): BatchCreateOpsDatasetItemsRequest {
        this['overwrite'] = overwrite;
        return this;
    }
    public withBody(body: BatchCreateOpsDatasetItemsRequestBody): BatchCreateOpsDatasetItemsRequest {
        this['body'] = body;
        return this;
    }
}