

export class ListOpsDatasetSchemasRequest {
    private 'dataset_id'?: string;
    public constructor(datasetId?: string) { 
        this['dataset_id'] = datasetId;
    }
    public withDatasetId(datasetId: string): ListOpsDatasetSchemasRequest {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
}