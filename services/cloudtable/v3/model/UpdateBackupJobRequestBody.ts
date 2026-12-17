import { BackupDatabaseObject } from './BackupDatabaseObject';


export class UpdateBackupJobRequestBody {
    private 'job_name'?: string;
    private 'database_objects'?: Array<BackupDatabaseObject>;
    private 'start_time'?: string;
    private 'interval_days'?: number;
    private 'retention_count'?: number;
    private 'is_enabled'?: boolean;
    public description?: string;
    public constructor(jobName?: string) { 
        this['job_name'] = jobName;
    }
    public withJobName(jobName: string): UpdateBackupJobRequestBody {
        this['job_name'] = jobName;
        return this;
    }
    public set jobName(jobName: string  | undefined) {
        this['job_name'] = jobName;
    }
    public get jobName(): string | undefined {
        return this['job_name'];
    }
    public withDatabaseObjects(databaseObjects: Array<BackupDatabaseObject>): UpdateBackupJobRequestBody {
        this['database_objects'] = databaseObjects;
        return this;
    }
    public set databaseObjects(databaseObjects: Array<BackupDatabaseObject>  | undefined) {
        this['database_objects'] = databaseObjects;
    }
    public get databaseObjects(): Array<BackupDatabaseObject> | undefined {
        return this['database_objects'];
    }
    public withStartTime(startTime: string): UpdateBackupJobRequestBody {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: string  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): string | undefined {
        return this['start_time'];
    }
    public withIntervalDays(intervalDays: number): UpdateBackupJobRequestBody {
        this['interval_days'] = intervalDays;
        return this;
    }
    public set intervalDays(intervalDays: number  | undefined) {
        this['interval_days'] = intervalDays;
    }
    public get intervalDays(): number | undefined {
        return this['interval_days'];
    }
    public withRetentionCount(retentionCount: number): UpdateBackupJobRequestBody {
        this['retention_count'] = retentionCount;
        return this;
    }
    public set retentionCount(retentionCount: number  | undefined) {
        this['retention_count'] = retentionCount;
    }
    public get retentionCount(): number | undefined {
        return this['retention_count'];
    }
    public withIsEnabled(isEnabled: boolean): UpdateBackupJobRequestBody {
        this['is_enabled'] = isEnabled;
        return this;
    }
    public set isEnabled(isEnabled: boolean  | undefined) {
        this['is_enabled'] = isEnabled;
    }
    public get isEnabled(): boolean | undefined {
        return this['is_enabled'];
    }
    public withDescription(description: string): UpdateBackupJobRequestBody {
        this['description'] = description;
        return this;
    }
}