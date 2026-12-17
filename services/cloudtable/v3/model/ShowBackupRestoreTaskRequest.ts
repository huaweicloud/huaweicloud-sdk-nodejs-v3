

export class ShowBackupRestoreTaskRequest {
    private 'cluster_id'?: string;
    private 'task_id'?: string;
    private 'X-Language'?: ShowBackupRestoreTaskRequestXLanguageEnum | string;
    private 'Content-Type'?: ShowBackupRestoreTaskRequestContentTypeEnum | string;
    public constructor(clusterId?: string, taskId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['task_id'] = taskId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): ShowBackupRestoreTaskRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withTaskId(taskId: string): ShowBackupRestoreTaskRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withXLanguage(xLanguage: ShowBackupRestoreTaskRequestXLanguageEnum | string): ShowBackupRestoreTaskRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: ShowBackupRestoreTaskRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): ShowBackupRestoreTaskRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: ShowBackupRestoreTaskRequestContentTypeEnum | string): ShowBackupRestoreTaskRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: ShowBackupRestoreTaskRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): ShowBackupRestoreTaskRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowBackupRestoreTaskRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowBackupRestoreTaskRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
