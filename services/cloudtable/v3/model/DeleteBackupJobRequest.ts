

export class DeleteBackupJobRequest {
    private 'cluster_id'?: string;
    private 'job_id'?: string;
    private 'is_delete_backups'?: boolean;
    private 'X-Language'?: DeleteBackupJobRequestXLanguageEnum | string;
    private 'Content-Type'?: DeleteBackupJobRequestContentTypeEnum | string;
    public constructor(clusterId?: string, jobId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['job_id'] = jobId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): DeleteBackupJobRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withJobId(jobId: string): DeleteBackupJobRequest {
        this['job_id'] = jobId;
        return this;
    }
    public set jobId(jobId: string  | undefined) {
        this['job_id'] = jobId;
    }
    public get jobId(): string | undefined {
        return this['job_id'];
    }
    public withIsDeleteBackups(isDeleteBackups: boolean): DeleteBackupJobRequest {
        this['is_delete_backups'] = isDeleteBackups;
        return this;
    }
    public set isDeleteBackups(isDeleteBackups: boolean  | undefined) {
        this['is_delete_backups'] = isDeleteBackups;
    }
    public get isDeleteBackups(): boolean | undefined {
        return this['is_delete_backups'];
    }
    public withXLanguage(xLanguage: DeleteBackupJobRequestXLanguageEnum | string): DeleteBackupJobRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: DeleteBackupJobRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): DeleteBackupJobRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: DeleteBackupJobRequestContentTypeEnum | string): DeleteBackupJobRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: DeleteBackupJobRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): DeleteBackupJobRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum DeleteBackupJobRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum DeleteBackupJobRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
