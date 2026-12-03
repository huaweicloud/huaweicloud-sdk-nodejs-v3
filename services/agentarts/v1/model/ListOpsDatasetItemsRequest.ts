

export class ListOpsDatasetItemsRequest {
    private 'dataset_id'?: string;
    private 'version_id'?: string;
    public offset?: number;
    public limit?: number;
    public constructor(datasetId?: string) { 
        this['dataset_id'] = datasetId;
    }
    public withDatasetId(datasetId: string): ListOpsDatasetItemsRequest {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withVersionId(versionId: string): ListOpsDatasetItemsRequest {
        this['version_id'] = versionId;
        return this;
    }
    public set versionId(versionId: string  | undefined) {
        this['version_id'] = versionId;
    }
    public get versionId(): string | undefined {
        return this['version_id'];
    }
    public withOffset(offset: number): ListOpsDatasetItemsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsDatasetItemsRequest {
        this['limit'] = limit;
        return this;
    }
}