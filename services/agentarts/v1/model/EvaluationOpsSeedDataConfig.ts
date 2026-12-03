

export class EvaluationOpsSeedDataConfig {
    public type?: EvaluationOpsSeedDataConfigTypeEnum | string;
    private 'dataset_id'?: string;
    private 'dataset_name'?: string;
    private 'dataset_version_id'?: string;
    private 'dataset_version'?: string;
    private 'file_name'?: string;
    private 'obs_tmp_file_id'?: string;
    public constructor() { 
    }
    public withType(type: EvaluationOpsSeedDataConfigTypeEnum | string): EvaluationOpsSeedDataConfig {
        this['type'] = type;
        return this;
    }
    public withDatasetId(datasetId: string): EvaluationOpsSeedDataConfig {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withDatasetName(datasetName: string): EvaluationOpsSeedDataConfig {
        this['dataset_name'] = datasetName;
        return this;
    }
    public set datasetName(datasetName: string  | undefined) {
        this['dataset_name'] = datasetName;
    }
    public get datasetName(): string | undefined {
        return this['dataset_name'];
    }
    public withDatasetVersionId(datasetVersionId: string): EvaluationOpsSeedDataConfig {
        this['dataset_version_id'] = datasetVersionId;
        return this;
    }
    public set datasetVersionId(datasetVersionId: string  | undefined) {
        this['dataset_version_id'] = datasetVersionId;
    }
    public get datasetVersionId(): string | undefined {
        return this['dataset_version_id'];
    }
    public withDatasetVersion(datasetVersion: string): EvaluationOpsSeedDataConfig {
        this['dataset_version'] = datasetVersion;
        return this;
    }
    public set datasetVersion(datasetVersion: string  | undefined) {
        this['dataset_version'] = datasetVersion;
    }
    public get datasetVersion(): string | undefined {
        return this['dataset_version'];
    }
    public withFileName(fileName: string): EvaluationOpsSeedDataConfig {
        this['file_name'] = fileName;
        return this;
    }
    public set fileName(fileName: string  | undefined) {
        this['file_name'] = fileName;
    }
    public get fileName(): string | undefined {
        return this['file_name'];
    }
    public withObsTmpFileId(obsTmpFileId: string): EvaluationOpsSeedDataConfig {
        this['obs_tmp_file_id'] = obsTmpFileId;
        return this;
    }
    public set obsTmpFileId(obsTmpFileId: string  | undefined) {
        this['obs_tmp_file_id'] = obsTmpFileId;
    }
    public get obsTmpFileId(): string | undefined {
        return this['obs_tmp_file_id'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum EvaluationOpsSeedDataConfigTypeEnum {
    DATASET = 'dataset',
    FILE = 'file'
}
