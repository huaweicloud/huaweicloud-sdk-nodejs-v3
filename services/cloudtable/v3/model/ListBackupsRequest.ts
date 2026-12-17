

export class ListBackupsRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: ListBackupsRequestXLanguageEnum | string;
    private 'Content-Type'?: ListBackupsRequestContentTypeEnum | string;
    public limit?: number;
    public offset?: number;
    private 'backup_source'?: string;
    public keyword?: string;
    private 'sort_key'?: ListBackupsRequestSortKeyEnum | string;
    private 'sort_dir'?: ListBackupsRequestSortDirEnum | string;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): ListBackupsRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: ListBackupsRequestXLanguageEnum | string): ListBackupsRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ListBackupsRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ListBackupsRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ListBackupsRequestContentTypeEnum | string): ListBackupsRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ListBackupsRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ListBackupsRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withLimit(limit: number): ListBackupsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListBackupsRequest {
        this['offset'] = offset;
        return this;
    }
    public withBackupSource(backupSource: string): ListBackupsRequest {
        this['backup_source'] = backupSource;
        return this;
    }
    public set backupSource(backupSource: string  | undefined) {
        this['backup_source'] = backupSource;
    }
    public get backupSource(): string | undefined {
        return this['backup_source'];
    }
    public withKeyword(keyword: string): ListBackupsRequest {
        this['keyword'] = keyword;
        return this;
    }
    public withSortKey(sortKey: ListBackupsRequestSortKeyEnum | string): ListBackupsRequest {
        this['sort_key'] = sortKey;
        return this;
    }
    public set sortKey(sortKey: ListBackupsRequestSortKeyEnum | string  | undefined) {
        this['sort_key'] = sortKey;
    }
    public get sortKey(): ListBackupsRequestSortKeyEnum | string | undefined {
        return this['sort_key'];
    }
    public withSortDir(sortDir: ListBackupsRequestSortDirEnum | string): ListBackupsRequest {
        this['sort_dir'] = sortDir;
        return this;
    }
    public set sortDir(sortDir: ListBackupsRequestSortDirEnum | string  | undefined) {
        this['sort_dir'] = sortDir;
    }
    public get sortDir(): ListBackupsRequestSortDirEnum | string | undefined {
        return this['sort_dir'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListBackupsRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ListBackupsRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
/**
    * @export
    * @enum {string}
    */
export enum ListBackupsRequestSortKeyEnum {
    CREATE_TIME = 'create_time'
}
/**
    * @export
    * @enum {string}
    */
export enum ListBackupsRequestSortDirEnum {
    ASC = 'asc',
    DESC = 'desc'
}
