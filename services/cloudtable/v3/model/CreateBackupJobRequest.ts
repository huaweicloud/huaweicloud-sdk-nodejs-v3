import { CreateBackupJobRequestBody } from './CreateBackupJobRequestBody';


export class CreateBackupJobRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: CreateBackupJobRequestXLanguageEnum | string;
    private 'Content-Type'?: CreateBackupJobRequestContentTypeEnum | string;
    public body?: CreateBackupJobRequestBody;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): CreateBackupJobRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: CreateBackupJobRequestXLanguageEnum | string): CreateBackupJobRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: CreateBackupJobRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): CreateBackupJobRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: CreateBackupJobRequestContentTypeEnum | string): CreateBackupJobRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: CreateBackupJobRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): CreateBackupJobRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withBody(body: CreateBackupJobRequestBody): CreateBackupJobRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateBackupJobRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateBackupJobRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
