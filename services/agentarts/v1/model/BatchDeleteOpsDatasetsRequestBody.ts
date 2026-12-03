

export class BatchDeleteOpsDatasetsRequestBody {
    private 'dataset_ids'?: Array<string>;
    public constructor(datasetIds?: Array<string>) { 
        this['dataset_ids'] = datasetIds;
    }
    public withDatasetIds(datasetIds: Array<string>): BatchDeleteOpsDatasetsRequestBody {
        this['dataset_ids'] = datasetIds;
        return this;
    }
    public set datasetIds(datasetIds: Array<string>  | undefined) {
        this['dataset_ids'] = datasetIds;
    }
    public get datasetIds(): Array<string> | undefined {
        return this['dataset_ids'];
    }
}