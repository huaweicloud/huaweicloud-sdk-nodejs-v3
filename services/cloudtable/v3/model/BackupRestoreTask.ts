

export class BackupRestoreTask {
    private 'task_id'?: string;
    private 'task_type'?: BackupRestoreTaskTaskTypeEnum | string;
    private 'task_status'?: BackupRestoreTaskTaskStatusEnum | string;
    private 'task_progress'?: string;
    private 'target_cluster_id'?: string;
    private 'target_cluster_name'?: string;
    private 'backup_id'?: string;
    private 'backup_name'?: string;
    private 'backup_job_id'?: string;
    private 'error_msg'?: string;
    private 'start_time'?: string;
    private 'end_time'?: string;
    public constructor(taskId?: string, taskType?: string, taskStatus?: string, startTime?: string) { 
        this['task_id'] = taskId;
        this['task_type'] = taskType;
        this['task_status'] = taskStatus;
        this['start_time'] = startTime;
    }
    public withTaskId(taskId: string): BackupRestoreTask {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withTaskType(taskType: BackupRestoreTaskTaskTypeEnum | string): BackupRestoreTask {
        this['task_type'] = taskType;
        return this;
    }
    public set taskType(taskType: BackupRestoreTaskTaskTypeEnum | string  | undefined) {
        this['task_type'] = taskType;
    }
    public get taskType(): BackupRestoreTaskTaskTypeEnum | string | undefined {
        return this['task_type'];
    }
    public withTaskStatus(taskStatus: BackupRestoreTaskTaskStatusEnum | string): BackupRestoreTask {
        this['task_status'] = taskStatus;
        return this;
    }
    public set taskStatus(taskStatus: BackupRestoreTaskTaskStatusEnum | string  | undefined) {
        this['task_status'] = taskStatus;
    }
    public get taskStatus(): BackupRestoreTaskTaskStatusEnum | string | undefined {
        return this['task_status'];
    }
    public withTaskProgress(taskProgress: string): BackupRestoreTask {
        this['task_progress'] = taskProgress;
        return this;
    }
    public set taskProgress(taskProgress: string  | undefined) {
        this['task_progress'] = taskProgress;
    }
    public get taskProgress(): string | undefined {
        return this['task_progress'];
    }
    public withTargetClusterId(targetClusterId: string): BackupRestoreTask {
        this['target_cluster_id'] = targetClusterId;
        return this;
    }
    public set targetClusterId(targetClusterId: string  | undefined) {
        this['target_cluster_id'] = targetClusterId;
    }
    public get targetClusterId(): string | undefined {
        return this['target_cluster_id'];
    }
    public withTargetClusterName(targetClusterName: string): BackupRestoreTask {
        this['target_cluster_name'] = targetClusterName;
        return this;
    }
    public set targetClusterName(targetClusterName: string  | undefined) {
        this['target_cluster_name'] = targetClusterName;
    }
    public get targetClusterName(): string | undefined {
        return this['target_cluster_name'];
    }
    public withBackupId(backupId: string): BackupRestoreTask {
        this['backup_id'] = backupId;
        return this;
    }
    public set backupId(backupId: string  | undefined) {
        this['backup_id'] = backupId;
    }
    public get backupId(): string | undefined {
        return this['backup_id'];
    }
    public withBackupName(backupName: string): BackupRestoreTask {
        this['backup_name'] = backupName;
        return this;
    }
    public set backupName(backupName: string  | undefined) {
        this['backup_name'] = backupName;
    }
    public get backupName(): string | undefined {
        return this['backup_name'];
    }
    public withBackupJobId(backupJobId: string): BackupRestoreTask {
        this['backup_job_id'] = backupJobId;
        return this;
    }
    public set backupJobId(backupJobId: string  | undefined) {
        this['backup_job_id'] = backupJobId;
    }
    public get backupJobId(): string | undefined {
        return this['backup_job_id'];
    }
    public withErrorMsg(errorMsg: string): BackupRestoreTask {
        this['error_msg'] = errorMsg;
        return this;
    }
    public set errorMsg(errorMsg: string  | undefined) {
        this['error_msg'] = errorMsg;
    }
    public get errorMsg(): string | undefined {
        return this['error_msg'];
    }
    public withStartTime(startTime: string): BackupRestoreTask {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: string  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): string | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: string): BackupRestoreTask {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: string  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): string | undefined {
        return this['end_time'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum BackupRestoreTaskTaskTypeEnum {
    BACKUP = 'BACKUP',
    RESTORE = 'RESTORE'
}
/**
    * @export
    * @enum {string}
    */
export enum BackupRestoreTaskTaskStatusEnum {
    RUNNING = 'RUNNING',
    FAILED = 'FAILED',
    STOPPED = 'STOPPED',
    SUCCESS = 'SUCCESS'
}
