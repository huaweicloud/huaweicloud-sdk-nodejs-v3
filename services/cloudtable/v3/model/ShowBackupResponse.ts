import { BackupDatabaseObject } from './BackupDatabaseObject';
import { BackupInfo } from './BackupInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowBackupResponse extends SdkResponse {
    private 'backup_id'?: string;
    private 'backup_name'?: string;
    public description?: string;
    private 'backup_status'?: ShowBackupResponseBackupStatusEnum | string;
    private 'backup_size'?: number;
    private 'create_time'?: string;
    private 'end_time'?: string;
    private 'backup_source'?: ShowBackupResponseBackupSourceEnum | string;
    private 'task_id'?: string;
    private 'database_objects'?: Array<BackupDatabaseObject>;
    private 'X-Request-Id'?: string;
    public constructor(backupId?: string, backupName?: string, backupStatus?: string, createTime?: string, databaseObjects?: Array<BackupDatabaseObject>) { 
        super();
        this['backup_id'] = backupId;
        this['backup_name'] = backupName;
        this['backup_status'] = backupStatus;
        this['create_time'] = createTime;
        this['database_objects'] = databaseObjects;
    }
    public withBackupId(backupId: string): ShowBackupResponse {
        this['backup_id'] = backupId;
        return this;
    }
    public set backupId(backupId: string  | undefined) {
        this['backup_id'] = backupId;
    }
    public get backupId(): string | undefined {
        return this['backup_id'];
    }
    public withBackupName(backupName: string): ShowBackupResponse {
        this['backup_name'] = backupName;
        return this;
    }
    public set backupName(backupName: string  | undefined) {
        this['backup_name'] = backupName;
    }
    public get backupName(): string | undefined {
        return this['backup_name'];
    }
    public withDescription(description: string): ShowBackupResponse {
        this['description'] = description;
        return this;
    }
    public withBackupStatus(backupStatus: ShowBackupResponseBackupStatusEnum | string): ShowBackupResponse {
        this['backup_status'] = backupStatus;
        return this;
    }
    public set backupStatus(backupStatus: ShowBackupResponseBackupStatusEnum | string  | undefined) {
        this['backup_status'] = backupStatus;
    }
    public get backupStatus(): ShowBackupResponseBackupStatusEnum | string | undefined {
        return this['backup_status'];
    }
    public withBackupSize(backupSize: number): ShowBackupResponse {
        this['backup_size'] = backupSize;
        return this;
    }
    public set backupSize(backupSize: number  | undefined) {
        this['backup_size'] = backupSize;
    }
    public get backupSize(): number | undefined {
        return this['backup_size'];
    }
    public withCreateTime(createTime: string): ShowBackupResponse {
        this['create_time'] = createTime;
        return this;
    }
    public set createTime(createTime: string  | undefined) {
        this['create_time'] = createTime;
    }
    public get createTime(): string | undefined {
        return this['create_time'];
    }
    public withEndTime(endTime: string): ShowBackupResponse {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: string  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): string | undefined {
        return this['end_time'];
    }
    public withBackupSource(backupSource: ShowBackupResponseBackupSourceEnum | string): ShowBackupResponse {
        this['backup_source'] = backupSource;
        return this;
    }
    public set backupSource(backupSource: ShowBackupResponseBackupSourceEnum | string  | undefined) {
        this['backup_source'] = backupSource;
    }
    public get backupSource(): ShowBackupResponseBackupSourceEnum | string | undefined {
        return this['backup_source'];
    }
    public withTaskId(taskId: string): ShowBackupResponse {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withDatabaseObjects(databaseObjects: Array<BackupDatabaseObject>): ShowBackupResponse {
        this['database_objects'] = databaseObjects;
        return this;
    }
    public set databaseObjects(databaseObjects: Array<BackupDatabaseObject>  | undefined) {
        this['database_objects'] = databaseObjects;
    }
    public get databaseObjects(): Array<BackupDatabaseObject> | undefined {
        return this['database_objects'];
    }
    public withXRequestId(xRequestId: string): ShowBackupResponse {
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
export enum ShowBackupResponseBackupStatusEnum {
    AVAILABLE = 'AVAILABLE',
    UNAVAILABLE = 'UNAVAILABLE',
    BACKUPING = 'BACKUPING'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowBackupResponseBackupSourceEnum {
    AUTO = 'AUTO',
    MANUAL = 'MANUAL'
}
