

export class ListBackupRestoreTasksRequest {
    private 'cluster_id'?: string;
    private 'X-Language'?: ListBackupRestoreTasksRequestXLanguageEnum | string;
    private 'Content-Type'?: ListBackupRestoreTasksRequestContentTypeEnum | string;
    public limit?: number;
    public offset?: number;
    private 'task_type'?: string;
    private 'task_id'?: string;
    private 'sort_key'?: ListBackupRestoreTasksRequestSortKeyEnum | string;
    private 'sort_dir'?: ListBackupRestoreTasksRequestSortDirEnum | string;
    public constructor(clusterId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): ListBackupRestoreTasksRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withXLanguage(xLanguage: ListBackupRestoreTasksRequestXLanguageEnum | string): ListBackupRestoreTasksRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ListBackupRestoreTasksRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ListBackupRestoreTasksRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ListBackupRestoreTasksRequestContentTypeEnum | string): ListBackupRestoreTasksRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ListBackupRestoreTasksRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ListBackupRestoreTasksRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
    public withLimit(limit: number): ListBackupRestoreTasksRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListBackupRestoreTasksRequest {
        this['offset'] = offset;
        return this;
    }
    public withTaskType(taskType: string): ListBackupRestoreTasksRequest {
        this['task_type'] = taskType;
        return this;
    }
    public set taskType(taskType: string  | undefined) {
        this['task_type'] = taskType;
    }
    public get taskType(): string | undefined {
        return this['task_type'];
    }
    public withTaskId(taskId: string): ListBackupRestoreTasksRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withSortKey(sortKey: ListBackupRestoreTasksRequestSortKeyEnum | string): ListBackupRestoreTasksRequest {
        this['sort_key'] = sortKey;
        return this;
    }
    public set sortKey(sortKey: ListBackupRestoreTasksRequestSortKeyEnum | string  | undefined) {
        this['sort_key'] = sortKey;
    }
    public get sortKey(): ListBackupRestoreTasksRequestSortKeyEnum | string | undefined {
        return this['sort_key'];
    }
    public withSortDir(sortDir: ListBackupRestoreTasksRequestSortDirEnum | string): ListBackupRestoreTasksRequest {
        this['sort_dir'] = sortDir;
        return this;
    }
    public set sortDir(sortDir: ListBackupRestoreTasksRequestSortDirEnum | string  | undefined) {
        this['sort_dir'] = sortDir;
    }
    public get sortDir(): ListBackupRestoreTasksRequestSortDirEnum | string | undefined {
        return this['sort_dir'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListBackupRestoreTasksRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ListBackupRestoreTasksRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
/**
    * @export
    * @enum {string}
    */
export enum ListBackupRestoreTasksRequestSortKeyEnum {
    START_TIME = 'start_time',
    END_TIME = 'end_time'
}
/**
    * @export
    * @enum {string}
    */
export enum ListBackupRestoreTasksRequestSortDirEnum {
    ASC = 'asc',
    DESC = 'desc'
}
