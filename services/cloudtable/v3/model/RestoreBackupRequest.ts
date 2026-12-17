import { RestoreBackupRequestBody } from './RestoreBackupRequestBody';


export class RestoreBackupRequest {
    private 'cluster_id'?: string;
    private 'backup_id'?: string;
    private 'X-Language'?: RestoreBackupRequestXLanguageEnum | string;
    private 'Content-Type'?: RestoreBackupRequestContentTypeEnum | string;
    public body?: RestoreBackupRequestBody;
    public constructor(clusterId?: string, backupId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['backup_id'] = backupId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): RestoreBackupRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withBackupId(backupId: string): RestoreBackupRequest {
        this['backup_id'] = backupId;
        return this;
    }
    public set backupId(backupId: string  | undefined) {
        this['backup_id'] = backupId;
    }
    public get backupId(): string | undefined {
        return this['backup_id'];
    }
    public withXLanguage(xLanguage: RestoreBackupRequestXLanguageEnum | string): RestoreBackupRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: RestoreBackupRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): RestoreBackupRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: RestoreBackupRequestContentTypeEnum | string): RestoreBackupRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: RestoreBackupRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): RestoreBackupRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withBody(body: RestoreBackupRequestBody): RestoreBackupRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum RestoreBackupRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum RestoreBackupRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
