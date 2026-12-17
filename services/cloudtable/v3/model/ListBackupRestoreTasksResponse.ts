import { BackupRestoreTask } from './BackupRestoreTask';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListBackupRestoreTasksResponse extends SdkResponse {
    private 'total_count'?: number;
    public tasks?: Array<BackupRestoreTask>;
    private 'X-Request-Id'?: string;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListBackupRestoreTasksResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withTasks(tasks: Array<BackupRestoreTask>): ListBackupRestoreTasksResponse {
        this['tasks'] = tasks;
        return this;
    }
    public withXRequestId(xRequestId: string): ListBackupRestoreTasksResponse {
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