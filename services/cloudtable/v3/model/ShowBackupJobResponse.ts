import { BackupDatabaseObject } from './BackupDatabaseObject';
import { BackupJob } from './BackupJob';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowBackupJobResponse extends SdkResponse {
    private 'job_id'?: string;
    public type?: ShowBackupJobResponseTypeEnum | string;
    private 'job_name'?: string;
    private 'backup_scope'?: ShowBackupJobResponseBackupScopeEnum | string;
    private 'start_time'?: string;
    private 'interval_days'?: number;
    private 'backup_count'?: number;
    private 'retention_count'?: number;
    public description?: string;
    private 'is_enabled'?: boolean;
    private 'create_time'?: string;
    private 'update_time'?: string;
    private 'error_msg'?: string;
    private 'last_task_id'?: string;
    private 'last_execute_time'?: string;
    private 'next_execute_time'?: string;
    private 'database_objects'?: Array<BackupDatabaseObject>;
    private 'X-Request-Id'?: string;
    public constructor(jobId?: string, type?: string, jobName?: string, isEnabled?: boolean, createTime?: string, updateTime?: string) { 
        super();
        this['job_id'] = jobId;
        this['type'] = type;
        this['job_name'] = jobName;
        this['is_enabled'] = isEnabled;
        this['create_time'] = createTime;
        this['update_time'] = updateTime;
    }
    public withJobId(jobId: string): ShowBackupJobResponse {
        this['job_id'] = jobId;
        return this;
    }
    public set jobId(jobId: string  | undefined) {
        this['job_id'] = jobId;
    }
    public get jobId(): string | undefined {
        return this['job_id'];
    }
    public withType(type: ShowBackupJobResponseTypeEnum | string): ShowBackupJobResponse {
        this['type'] = type;
        return this;
    }
    public withJobName(jobName: string): ShowBackupJobResponse {
        this['job_name'] = jobName;
        return this;
    }
    public set jobName(jobName: string  | undefined) {
        this['job_name'] = jobName;
    }
    public get jobName(): string | undefined {
        return this['job_name'];
    }
    public withBackupScope(backupScope: ShowBackupJobResponseBackupScopeEnum | string): ShowBackupJobResponse {
        this['backup_scope'] = backupScope;
        return this;
    }
    public set backupScope(backupScope: ShowBackupJobResponseBackupScopeEnum | string  | undefined) {
        this['backup_scope'] = backupScope;
    }
    public get backupScope(): ShowBackupJobResponseBackupScopeEnum | string | undefined {
        return this['backup_scope'];
    }
    public withStartTime(startTime: string): ShowBackupJobResponse {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: string  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): string | undefined {
        return this['start_time'];
    }
    public withIntervalDays(intervalDays: number): ShowBackupJobResponse {
        this['interval_days'] = intervalDays;
        return this;
    }
    public set intervalDays(intervalDays: number  | undefined) {
        this['interval_days'] = intervalDays;
    }
    public get intervalDays(): number | undefined {
        return this['interval_days'];
    }
    public withBackupCount(backupCount: number): ShowBackupJobResponse {
        this['backup_count'] = backupCount;
        return this;
    }
    public set backupCount(backupCount: number  | undefined) {
        this['backup_count'] = backupCount;
    }
    public get backupCount(): number | undefined {
        return this['backup_count'];
    }
    public withRetentionCount(retentionCount: number): ShowBackupJobResponse {
        this['retention_count'] = retentionCount;
        return this;
    }
    public set retentionCount(retentionCount: number  | undefined) {
        this['retention_count'] = retentionCount;
    }
    public get retentionCount(): number | undefined {
        return this['retention_count'];
    }
    public withDescription(description: string): ShowBackupJobResponse {
        this['description'] = description;
        return this;
    }
    public withIsEnabled(isEnabled: boolean): ShowBackupJobResponse {
        this['is_enabled'] = isEnabled;
        return this;
    }
    public set isEnabled(isEnabled: boolean  | undefined) {
        this['is_enabled'] = isEnabled;
    }
    public get isEnabled(): boolean | undefined {
        return this['is_enabled'];
    }
    public withCreateTime(createTime: string): ShowBackupJobResponse {
        this['create_time'] = createTime;
        return this;
    }
    public set createTime(createTime: string  | undefined) {
        this['create_time'] = createTime;
    }
    public get createTime(): string | undefined {
        return this['create_time'];
    }
    public withUpdateTime(updateTime: string): ShowBackupJobResponse {
        this['update_time'] = updateTime;
        return this;
    }
    public set updateTime(updateTime: string  | undefined) {
        this['update_time'] = updateTime;
    }
    public get updateTime(): string | undefined {
        return this['update_time'];
    }
    public withErrorMsg(errorMsg: string): ShowBackupJobResponse {
        this['error_msg'] = errorMsg;
        return this;
    }
    public set errorMsg(errorMsg: string  | undefined) {
        this['error_msg'] = errorMsg;
    }
    public get errorMsg(): string | undefined {
        return this['error_msg'];
    }
    public withLastTaskId(lastTaskId: string): ShowBackupJobResponse {
        this['last_task_id'] = lastTaskId;
        return this;
    }
    public set lastTaskId(lastTaskId: string  | undefined) {
        this['last_task_id'] = lastTaskId;
    }
    public get lastTaskId(): string | undefined {
        return this['last_task_id'];
    }
    public withLastExecuteTime(lastExecuteTime: string): ShowBackupJobResponse {
        this['last_execute_time'] = lastExecuteTime;
        return this;
    }
    public set lastExecuteTime(lastExecuteTime: string  | undefined) {
        this['last_execute_time'] = lastExecuteTime;
    }
    public get lastExecuteTime(): string | undefined {
        return this['last_execute_time'];
    }
    public withNextExecuteTime(nextExecuteTime: string): ShowBackupJobResponse {
        this['next_execute_time'] = nextExecuteTime;
        return this;
    }
    public set nextExecuteTime(nextExecuteTime: string  | undefined) {
        this['next_execute_time'] = nextExecuteTime;
    }
    public get nextExecuteTime(): string | undefined {
        return this['next_execute_time'];
    }
    public withDatabaseObjects(databaseObjects: Array<BackupDatabaseObject>): ShowBackupJobResponse {
        this['database_objects'] = databaseObjects;
        return this;
    }
    public set databaseObjects(databaseObjects: Array<BackupDatabaseObject>  | undefined) {
        this['database_objects'] = databaseObjects;
    }
    public get databaseObjects(): Array<BackupDatabaseObject> | undefined {
        return this['database_objects'];
    }
    public withXRequestId(xRequestId: string): ShowBackupJobResponse {
        this['X-Request-Id'] = xRequestId;
        return this;
    }
    public set xRequestId(xRequestId: string  | undefined) {
        this['X-Request-Id'] = xRequestId;
    }
    public get xRequestId(): string | undefined {
        return this['X-Request-Id'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowBackupJobResponseTypeEnum {
    SCHEDULED = 'SCHEDULED',
    ONE_TIME = 'ONE_TIME'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowBackupJobResponseBackupScopeEnum {
    CLUSTER = 'CLUSTER',
    DATABASE = 'DATABASE',
    TABLES = 'TABLES'
}
