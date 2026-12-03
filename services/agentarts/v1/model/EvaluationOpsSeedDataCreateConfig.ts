

export class EvaluationOpsSeedDataCreateConfig {
    public type?: EvaluationOpsSeedDataCreateConfigTypeEnum | string;
    private 'dataset_id'?: string;
    private 'dataset_version_id'?: string;
    public constructor() { 
    }
    public withType(type: EvaluationOpsSeedDataCreateConfigTypeEnum | string): EvaluationOpsSeedDataCreateConfig {
        this['type'] = type;
        return this;
    }
    public withDatasetId(datasetId: string): EvaluationOpsSeedDataCreateConfig {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withDatasetVersionId(datasetVersionId: string): EvaluationOpsSeedDataCreateConfig {
        this['dataset_version_id'] = datasetVersionId;
        return this;
    }
    public set datasetVersionId(datasetVersionId: string  | undefined) {
        this['dataset_version_id'] = datasetVersionId;
    }
    public get datasetVersionId(): string | undefined {
        return this['dataset_version_id'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum EvaluationOpsSeedDataCreateConfigTypeEnum {
    DATASET = 'dataset',
    FILE = 'file'
}
