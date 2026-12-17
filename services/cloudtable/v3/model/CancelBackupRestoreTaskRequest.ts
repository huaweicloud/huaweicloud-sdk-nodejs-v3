

export class CancelBackupRestoreTaskRequest {
    private 'cluster_id'?: string;
    private 'task_id'?: string;
    private 'X-Language'?: CancelBackupRestoreTaskRequestXLanguageEnum | string;
    private 'Content-Type'?: CancelBackupRestoreTaskRequestContentTypeEnum | string;
    public constructor(clusterId?: string, taskId?: string, contentType?: string) { 
        this['cluster_id'] = clusterId;
        this['task_id'] = taskId;
        this['Content-Type'] = contentType;
    }
    public withClusterId(clusterId: string): CancelBackupRestoreTaskRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withTaskId(taskId: string): CancelBackupRestoreTaskRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withXLanguage(xLanguage: CancelBackupRestoreTaskRequestXLanguageEnum | string): CancelBackupRestoreTaskRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: CancelBackupRestoreTaskRequestXLanguageEnum | string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): CancelBackupRestoreTaskRequestXLanguageEnum | string | undefined {
        return this['X-Language'];
    }
    public withContentType(contentType: CancelBackupRestoreTaskRequestContentTypeEnum | string): CancelBackupRestoreTaskRequest {
        this['Content-Type'] = contentType;
        return this;
    }
    public set contentType(contentType: CancelBackupRestoreTaskRequestContentTypeEnum | string  | undefined) {
        this['Content-Type'] = contentType;
    }
    public get contentType(): CancelBackupRestoreTaskRequestContentTypeEnum | string | undefined {
        return this['Content-Type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CancelBackupRestoreTaskRequestXLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
/**
    * @export
    * @enum {string}
    */
export enum CancelBackupRestoreTaskRequestContentTypeEnum {
    APPLICATION_JSON = 'application/json'
}
