

export class ListBackupJobsRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: ListBackupJobsRequestXLanguageEnum | string;
    private 'Content-Type'?: ListBackupJobsRequestContentTypeEnum | string;
    public limit?: number;
    public offset?: number;
    private 'job_type'?: string;
    public keyword?: string;
    private 'sort_key'?: ListBackupJobsRequestSortKeyEnum | string;
    private 'sort_dir'?: ListBackupJobsRequestSortDirEnum | string;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): ListBackupJobsRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: ListBackupJobsRequestXLanguageEnum | string): ListBackupJobsRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ListBackupJobsRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ListBackupJobsRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ListBackupJobsRequestContentTypeEnum | string): ListBackupJobsRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ListBackupJobsRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ListBackupJobsRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withLimit(limit: number): ListBackupJobsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListBackupJobsRequest {
        this['offset'] = offset;
        return this;
    }
    public withJobType(jobType: string): ListBackupJobsRequest {
        this['job_type'] = jobType;
        return this;
    }
    public set jobType(jobType: string  | undefined) {
        this['job_type'] = jobType;
    }
    public get jobType(): string | undefined {
        return this['job_type'];
    }
    public withKeyword(keyword: string): ListBackupJobsRequest {
        this['keyword'] = keyword;
        return this;
    }
    public withSortKey(sortKey: ListBackupJobsRequestSortKeyEnum | string): ListBackupJobsRequest {
        this['sort_key'] = sortKey;
        return this;
    }
    public set sortKey(sortKey: ListBackupJobsRequestSortKeyEnum | string  | undefined) {
        this['sort_key'] = sortKey;
    }
    public get sortKey(): ListBackupJobsRequestSortKeyEnum | string | undefined {
        return this['sort_key'];
    }
    public withSortDir(sortDir: ListBackupJobsRequestSortDirEnum | string): ListBackupJobsRequest {
        this['sort_dir'] = sortDir;
        return this;
    }
    public set sortDir(sortDir: ListBackupJobsRequestSortDirEnum | string  | undefined) {
        this['sort_dir'] = sortDir;
    }
    public get sortDir(): ListBackupJobsRequestSortDirEnum | string | undefined {
        return this['sort_dir'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListBackupJobsRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ListBackupJobsRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
/**
    * @export
    * @enum {string}
    */
export enum ListBackupJobsRequestSortKeyEnum {
    CREATE_TIME = 'create_time',
    UPDATE_TIME = 'update_time'
}
/**
    * @export
    * @enum {string}
    */
export enum ListBackupJobsRequestSortDirEnum {
    ASC = 'asc',
    DESC = 'desc'
}
