

export class ShowBackupRequest {
    private 'cluster_id'?: string;
    private 'backup_id'?: string;
    private 'X-Language'?: ShowBackupRequestXLanguageEnum | string;
    private 'Content-Type'?: ShowBackupRequestContentTypeEnum | string;
    public constructor(clusterId?: string, backupId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['backup_id'] = backupId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): ShowBackupRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withBackupId(backupId: string): ShowBackupRequest {
        this['backup_id'] = backupId;
        return this;
    }
    public set backupId(backupId: string  | undefined) {
        this['backup_id'] = backupId;
    }
    public get backupId(): string | undefined {
        return this['backup_id'];
    }
    public withXLanguage(xLanguage: ShowBackupRequestXLanguageEnum | string): ShowBackupRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ShowBackupRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ShowBackupRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ShowBackupRequestContentTypeEnum | string): ShowBackupRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ShowBackupRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ShowBackupRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowBackupRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowBackupRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
