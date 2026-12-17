

export class BackupInfo {
    private 'backup_id'?: string;
    private 'backup_name'?: string;
    public description?: string;
    private 'backup_status'?: BackupInfoBackupStatusEnum | string;
    private 'backup_size'?: number;
    private 'create_time'?: string;
    private 'end_time'?: string;
    private 'backup_source'?: BackupInfoBackupSourceEnum | string;
    private 'task_id'?: string;
    public constructor(backupId?: string, backupName?: string, backupStatus?: string, createTime?: string) { 
        this['backup_id'] = backupId;
        this['backup_name'] = backupName;
        this['backup_status'] = backupStatus;
        this['create_time'] = createTime;
    }
    public withBackupId(backupId: string): BackupInfo {
        this['backup_id'] = backupId;
        return this;
    }
    public set backupId(backupId: string  | undefined) {
        this['backup_id'] = backupId;
    }
    public get backupId(): string | undefined {
        return this['backup_id'];
    }
    public withBackupName(backupName: string): BackupInfo {
        this['backup_name'] = backupName;
        return this;
    }
    public set backupName(backupName: string  | undefined) {
        this['backup_name'] = backupName;
    }
    public get backupName(): string | undefined {
        return this['backup_name'];
    }
    public withDescription(description: string): BackupInfo {
        this['description'] = description;
        return this;
    }
    public withBackupStatus(backupStatus: BackupInfoBackupStatusEnum | string): BackupInfo {
        this['backup_status'] = backupStatus;
        return this;
    }
    public set backupStatus(backupStatus: BackupInfoBackupStatusEnum | string  | undefined) {
        this['backup_status'] = backupStatus;
    }
    public get backupStatus(): BackupInfoBackupStatusEnum | string | undefined {
        return this['backup_status'];
    }
    public withBackupSize(backupSize: number): BackupInfo {
        this['backup_size'] = backupSize;
        return this;
    }
    public set backupSize(backupSize: number  | undefined) {
        this['backup_size'] = backupSize;
    }
    public get backupSize(): number | undefined {
        return this['backup_size'];
    }
    public withCreateTime(createTime: string): BackupInfo {
        this['create_time'] = createTime;
        return this;
    }
    public set createTime(createTime: string  | undefined) {
        this['create_time'] = createTime;
    }
    public get createTime(): string | undefined {
        return this['create_time'];
    }
    public withEndTime(endTime: string): BackupInfo {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: string  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): string | undefined {
        return this['end_time'];
    }
    public withBackupSource(backupSource: BackupInfoBackupSourceEnum | string): BackupInfo {
        this['backup_source'] = backupSource;
        return this;
    }
    public set backupSource(backupSource: BackupInfoBackupSourceEnum | string  | undefined) {
        this['backup_source'] = backupSource;
    }
    public get backupSource(): BackupInfoBackupSourceEnum | string | undefined {
        return this['backup_source'];
    }
    public withTaskId(taskId: string): BackupInfo {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum BackupInfoBackupStatusEnum {
    AVAILABLE = 'AVAILABLE',
    UNAVAILABLE = 'UNAVAILABLE',
    BACKUPING = 'BACKUPING'
}
/**
    * @export
    * @enum {string}
    */
export enum BackupInfoBackupSourceEnum {
    AUTO = 'AUTO',
    MANUAL = 'MANUAL'
}
