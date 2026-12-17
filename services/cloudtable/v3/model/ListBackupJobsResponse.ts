import { BackupJob } from './BackupJob';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListBackupJobsResponse extends SdkResponse {
    private 'total_count'?: number;
    private 'backup_jobs'?: Array<BackupJob>;
    private 'X-Request-Id'?: string;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListBackupJobsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withBackupJobs(backupJobs: Array<BackupJob>): ListBackupJobsResponse {
        this['backup_jobs'] = backupJobs;
        return this;
    }
    public set backupJobs(backupJobs: Array<BackupJob>  | undefined) {
        this['backup_jobs'] = backupJobs;
    }
    public get backupJobs(): Array<BackupJob> | undefined {
        return this['backup_jobs'];
    }
    public withXRequestId(xRequestId: string): ListBackupJobsResponse {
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