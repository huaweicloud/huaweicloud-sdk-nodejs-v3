import { DesktopProcessInfo } from './DesktopProcessInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListDesktopProcessesResponse extends SdkResponse {
    private 'total_count'?: number;
    public processes?: Array<DesktopProcessInfo>;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListDesktopProcessesResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withProcesses(processes: Array<DesktopProcessInfo>): ListDesktopProcessesResponse {
        this['processes'] = processes;
        return this;
    }
}