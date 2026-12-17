import { UpdateBackupJobRequestBody } from './UpdateBackupJobRequestBody';


export class UpdateBackupJobRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: UpdateBackupJobRequestXLanguageEnum | string;
    private 'Content-Type'?: UpdateBackupJobRequestContentTypeEnum | string;
    private 'job_id'?: string;
    public body?: UpdateBackupJobRequestBody;
    public constructor(clusterId?: string, contentType?: string, jobId?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
        this['job_id'] = jobId;
    }
    public withClusterId(clusterId: string): UpdateBackupJobRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: UpdateBackupJobRequestXLanguageEnum | string): UpdateBackupJobRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: UpdateBackupJobRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): UpdateBackupJobRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: UpdateBackupJobRequestContentTypeEnum | string): UpdateBackupJobRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: UpdateBackupJobRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): UpdateBackupJobRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withJobId(jobId: string): UpdateBackupJobRequest {
        this['job_id'] = jobId;
        return this;
    }
    public set jobId(jobId: string  | undefined) {
        this['job_id'] = jobId;
    }
    public get jobId(): string | undefined {
        return this['job_id'];
    }
    public withBody(body: UpdateBackupJobRequestBody): UpdateBackupJobRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpdateBackupJobRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum UpdateBackupJobRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
