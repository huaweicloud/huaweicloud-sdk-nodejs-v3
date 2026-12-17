import { BackupDatabaseMapping } from './BackupDatabaseMapping';
import { BackupRestoreTask } from './BackupRestoreTask';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowBackupRestoreTaskResponse extends SdkResponse {
    private 'task_id'?: string;
    private 'task_type'?: ShowBackupRestoreTaskResponseTaskTypeEnum | string;
    private 'task_status'?: ShowBackupRestoreTaskResponseTaskStatusEnum | string;
    private 'task_progress'?: string;
    private 'target_cluster_id'?: string;
    private 'target_cluster_name'?: string;
    private 'backup_id'?: string;
    private 'backup_name'?: string;
    private 'backup_job_id'?: string;
    private 'error_msg'?: string;
    private 'start_time'?: string;
    private 'end_time'?: string;
    public metadata?: Array<BackupDatabaseMapping>;
    private 'X-Request-Id'?: string;
    public constructor(taskId?: string, taskType?: string, taskStatus?: string, startTime?: string) { 
        super();
        this['task_id'] = taskId;
        this['task_type'] = taskType;
        this['task_status'] = taskStatus;
        this['start_time'] = startTime;
    }
    public withTaskId(taskId: string): ShowBackupRestoreTaskResponse {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withTaskType(taskType: ShowBackupRestoreTaskResponseTaskTypeEnum | string): ShowBackupRestoreTaskResponse {
        this['task_type'] = taskType;
        return this;
    }
    public set taskType(taskType: ShowBackupRestoreTaskResponseTaskTypeEnum | string  | undefined) {
        this['task_type'] = taskType;
    }
    public get taskType(): ShowBackupRestoreTaskResponseTaskTypeEnum | string | undefined {
        return this['task_type'];
    }
    public withTaskStatus(taskStatus: ShowBackupRestoreTaskResponseTaskStatusEnum | string): ShowBackupRestoreTaskResponse {
        this['task_status'] = taskStatus;
        return this;
    }
    public set taskStatus(taskStatus: ShowBackupRestoreTaskResponseTaskStatusEnum | string  | undefined) {
        this['task_status'] = taskStatus;
    }
    public get taskStatus(): ShowBackupRestoreTaskResponseTaskStatusEnum | string | undefined {
        return this['task_status'];
    }
    public withTaskProgress(taskProgress: string): ShowBackupRestoreTaskResponse {
        this['task_progress'] = taskProgress;
        return this;
    }
    public set taskProgress(taskProgress: string  | undefined) {
        this['task_progress'] = taskProgress;
    }
    public get taskProgress(): string | undefined {
        return this['task_progress'];
    }
    public withTargetClusterId(targetClusterId: string): ShowBackupRestoreTaskResponse {
        this['target_cluster_id'] = targetClusterId;
        return this;
    }
    public set targetClusterId(targetClusterId: string  | undefined) {
        this['target_cluster_id'] = targetClusterId;
    }
    public get targetClusterId(): string | undefined {
        return this['target_cluster_id'];
    }
    public withTargetClusterName(targetClusterName: string): ShowBackupRestoreTaskResponse {
        this['target_cluster_name'] = targetClusterName;
        return this;
    }
    public set targetClusterName(targetClusterName: string  | undefined) {
        this['target_cluster_name'] = targetClusterName;
    }
    public get targetClusterName(): string | undefined {
        return this['target_cluster_name'];
    }
    public withBackupId(backupId: string): ShowBackupRestoreTaskResponse {
        this['backup_id'] = backupId;
        return this;
    }
    public set backupId(backupId: string  | undefined) {
        this['backup_id'] = backupId;
    }
    public get backupId(): string | undefined {
        return this['backup_id'];
    }
    public withBackupName(backupName: string): ShowBackupRestoreTaskResponse {
        this['backup_name'] = backupName;
        return this;
    }
    public set backupName(backupName: string  | undefined) {
        this['backup_name'] = backupName;
    }
    public get backupName(): string | undefined {
        return this['backup_name'];
    }
    public withBackupJobId(backupJobId: string): ShowBackupRestoreTaskResponse {
        this['backup_job_id'] = backupJobId;
        return this;
    }
    public set backupJobId(backupJobId: string  | undefined) {
        this['backup_job_id'] = backupJobId;
    }
    public get backupJobId(): string | undefined {
        return this['backup_job_id'];
    }
    public withErrorMsg(errorMsg: string): ShowBackupRestoreTaskResponse {
        this['error_msg'] = errorMsg;
        return this;
    }
    public set errorMsg(errorMsg: string  | undefined) {
        this['error_msg'] = errorMsg;
    }
    public get errorMsg(): string | undefined {
        return this['error_msg'];
    }
    public withStartTime(startTime: string): ShowBackupRestoreTaskResponse {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: string  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): string | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: string): ShowBackupRestoreTaskResponse {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: string  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): string | undefined {
        return this['end_time'];
    }
    public withMetadata(metadata: Array<BackupDatabaseMapping>): ShowBackupRestoreTaskResponse {
        this['metadata'] = metadata;
        return this;
    }
    public withXRequestId(xRequestId: string): ShowBackupRestoreTaskResponse {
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
export enum ShowBackupRestoreTaskResponseTaskTypeEnum {
    BACKUP = 'BACKUP',
    RESTORE = 'RESTORE'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowBackupRestoreTaskResponseTaskStatusEnum {
    RUNNING = 'RUNNING',
    FAILED = 'FAILED',
    STOPPED = 'STOPPED',
    SUCCESS = 'SUCCESS'
}
