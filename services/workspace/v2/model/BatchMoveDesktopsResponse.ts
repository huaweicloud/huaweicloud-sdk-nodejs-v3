import { FailedDesktop } from './FailedDesktop';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class BatchMoveDesktopsResponse extends SdkResponse {
    private 'job_id'?: string;
    private 'failed_desktops'?: Array<FailedDesktop>;
    public constructor() { 
        super();
    }
    public withJobId(jobId: string): BatchMoveDesktopsResponse {
        this['job_id'] = jobId;
        return this;
    }
    public set jobId(jobId: string  | undefined) {
        this['job_id'] = jobId;
    }
    public get jobId(): string | undefined {
        return this['job_id'];
    }
    public withFailedDesktops(failedDesktops: Array<FailedDesktop>): BatchMoveDesktopsResponse {
        this['failed_desktops'] = failedDesktops;
        return this;
    }
    public set failedDesktops(failedDesktops: Array<FailedDesktop>  | undefined) {
        this['failed_desktops'] = failedDesktops;
    }
    public get failedDesktops(): Array<FailedDesktop> | undefined {
        return this['failed_desktops'];
    }
}