

export class ShowBackupJobRequest {
    private 'cluster_id'?: string;
    private 'job_id'?: string;
    private 'X-Language'?: ShowBackupJobRequestXLanguageEnum | string;
    private 'Content-Type'?: ShowBackupJobRequestContentTypeEnum | string;
    public constructor(clusterId?: string, jobId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['job_id'] = jobId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): ShowBackupJobRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withJobId(jobId: string): ShowBackupJobRequest {
        this['job_id'] = jobId;
        return this;
    }
    public set jobId(jobId: string  | undefined) {
        this['job_id'] = jobId;
    }
    public get jobId(): string | undefined {
        return this['job_id'];
    }
    public withXLanguage(xLanguage: ShowBackupJobRequestXLanguageEnum | string): ShowBackupJobRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ShowBackupJobRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ShowBackupJobRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ShowBackupJobRequestContentTypeEnum | string): ShowBackupJobRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ShowBackupJobRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ShowBackupJobRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowBackupJobRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowBackupJobRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
