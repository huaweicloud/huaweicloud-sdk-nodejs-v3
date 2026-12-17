

export class DeleteBackupRequest {
    private 'cluster_id'?: string;
    private 'backup_id'?: string;
    private 'X-Language'?: DeleteBackupRequestXLanguageEnum | string;
    private 'Content-Type'?: DeleteBackupRequestContentTypeEnum | string;
    public constructor(clusterId?: string, backupId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['backup_id'] = backupId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): DeleteBackupRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withBackupId(backupId: string): DeleteBackupRequest {
        this['backup_id'] = backupId;
        return this;
    }
    public set backupId(backupId: string  | undefined) {
        this['backup_id'] = backupId;
    }
    public get backupId(): string | undefined {
        return this['backup_id'];
    }
    public withXLanguage(xLanguage: DeleteBackupRequestXLanguageEnum | string): DeleteBackupRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: DeleteBackupRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): DeleteBackupRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: DeleteBackupRequestContentTypeEnum | string): DeleteBackupRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: DeleteBackupRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): DeleteBackupRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum DeleteBackupRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum DeleteBackupRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
