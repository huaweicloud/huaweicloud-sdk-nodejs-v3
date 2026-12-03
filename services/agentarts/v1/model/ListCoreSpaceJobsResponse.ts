import { CoreSpaceJobSummary } from './CoreSpaceJobSummary';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreSpaceJobsResponse extends SdkResponse {
    public jobs?: Array<CoreSpaceJobSummary>;
    public size?: number;
    public total?: number;
    public constructor() { 
        super();
    }
    public withJobs(jobs: Array<CoreSpaceJobSummary>): ListCoreSpaceJobsResponse {
        this['jobs'] = jobs;
        return this;
    }
    public withSize(size: number): ListCoreSpaceJobsResponse {
        this['size'] = size;
        return this;
    }
    public withTotal(total: number): ListCoreSpaceJobsResponse {
        this['total'] = total;
        return this;
    }
}