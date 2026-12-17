import { BackupInfo } from './BackupInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListBackupsResponse extends SdkResponse {
    private 'total_count'?: number;
    private 'backup_list'?: Array<BackupInfo>;
    private 'X-Request-Id'?: string;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListBackupsResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withBackupList(backupList: Array<BackupInfo>): ListBackupsResponse {
        this['backup_list'] = backupList;
        return this;
    }
    public set backupList(backupList: Array<BackupInfo>  | undefined) {
        this['backup_list'] = backupList;
    }
    public get backupList(): Array<BackupInfo> | undefined {
        return this['backup_list'];
    }
    public withXRequestId(xRequestId: string): ListBackupsResponse {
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