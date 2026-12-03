

export class DeleteOpsDatasetVersionRequest {
    private 'dataset_id'?: string;
    private 'version_id'?: string;
    public constructor(datasetId?: string, versionId?: string) { 
        this['dataset_id'] = datasetId;
        this['version_id'] = versionId;
    }
    public withDatasetId(datasetId: string): DeleteOpsDatasetVersionRequest {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withVersionId(versionId: string): DeleteOpsDatasetVersionRequest {
        this['version_id'] = versionId;
        return this;
    }
    public set versionId(versionId: string  | undefined) {
        this['version_id'] = versionId;
    }
    public get versionId(): string | undefined {
        return this['version_id'];
    }
}