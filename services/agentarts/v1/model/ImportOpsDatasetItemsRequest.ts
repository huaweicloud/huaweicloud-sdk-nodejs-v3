

export class ImportOpsDatasetItemsRequest {
    private 'dataset_id'?: string;
    private 'source_version_id'?: string;
    public overwrite?: boolean;
    private 'get_obs_url'?: boolean;
    private 'obs_object_name'?: string;
    private 'obs_file_hash'?: string;
    public constructor(datasetId?: string) { 
        this['dataset_id'] = datasetId;
    }
    public withDatasetId(datasetId: string): ImportOpsDatasetItemsRequest {
        this['dataset_id'] = datasetId;
        return this;
    }
    public set datasetId(datasetId: string  | undefined) {
        this['dataset_id'] = datasetId;
    }
    public get datasetId(): string | undefined {
        return this['dataset_id'];
    }
    public withSourceVersionId(sourceVersionId: string): ImportOpsDatasetItemsRequest {
        this['source_version_id'] = sourceVersionId;
        return this;
    }
    public set sourceVersionId(sourceVersionId: string  | undefined) {
        this['source_version_id'] = sourceVersionId;
    }
    public get sourceVersionId(): string | undefined {
        return this['source_version_id'];
    }
    public withOverwrite(overwrite: boolean): ImportOpsDatasetItemsRequest {
        this['overwrite'] = overwrite;
        return this;
    }
    public withGetObsUrl(getObsUrl: boolean): ImportOpsDatasetItemsRequest {
        this['get_obs_url'] = getObsUrl;
        return this;
    }
    public set getObsUrl(getObsUrl: boolean  | undefined) {
        this['get_obs_url'] = getObsUrl;
    }
    public get getObsUrl(): boolean | undefined {
        return this['get_obs_url'];
    }
    public withObsObjectName(obsObjectName: string): ImportOpsDatasetItemsRequest {
        this['obs_object_name'] = obsObjectName;
        return this;
    }
    public set obsObjectName(obsObjectName: string  | undefined) {
        this['obs_object_name'] = obsObjectName;
    }
    public get obsObjectName(): string | undefined {
        return this['obs_object_name'];
    }
    public withObsFileHash(obsFileHash: string): ImportOpsDatasetItemsRequest {
        this['obs_file_hash'] = obsFileHash;
        return this;
    }
    public set obsFileHash(obsFileHash: string  | undefined) {
        this['obs_file_hash'] = obsFileHash;
    }
    public get obsFileHash(): string | undefined {
        return this['obs_file_hash'];
    }
}