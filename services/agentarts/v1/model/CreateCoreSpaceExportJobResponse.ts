import { CreateJobResponseBody } from './CreateJobResponseBody';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateCoreSpaceExportJobResponse extends SdkResponse {
    private 'job_id'?: string;
    public constructor(jobId?: string) { 
        super();
        this['job_id'] = jobId;
    }
    public withJobId(jobId: string): CreateCoreSpaceExportJobResponse {
        this['job_id'] = jobId;
        return this;
    }
    public set jobId(jobId: string  | undefined) {
        this['job_id'] = jobId;
    }
    public get jobId(): string | undefined {
        return this['job_id'];
    }
}