

export class ListOpsDatasetVersionsRequest {
    private 'dataset_id'?: string;
    public offset?: number;
    public limit?: number;
    public constructor(datasetId?: string) { 
        this['dataset_id'] = datasetId;
    }
    public withDatasetId(datasetId: string): ListOpsDatasetVersionsRequest {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withOffset(offset: number): ListOpsDatasetVersionsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsDatasetVersionsRequest {
        this['limit'] = limit;
        return this;
    }
}