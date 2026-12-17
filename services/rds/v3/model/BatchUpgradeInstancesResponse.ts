import { BatchUpgradeErrorResponse } from './BatchUpgradeErrorResponse';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class BatchUpgradeInstancesResponse extends SdkResponse {
    private 'job_id'?: string;
    public records?: Array<BatchUpgradeErrorResponse>;
    public constructor() { 
        super();
    }
    public withJobId(jobId: string): BatchUpgradeInstancesResponse {
        this['job_id'] = jobId;
        return this;
    }
    public set jobId(jobId: string  | undefined) {
        this['job_id'] = jobId;
    }
    public get jobId(): string | undefined {
        return this['job_id'];
    }
    public withRecords(records: Array<BatchUpgradeErrorResponse>): BatchUpgradeInstancesResponse {
        this['records'] = records;
        return this;
    }
}