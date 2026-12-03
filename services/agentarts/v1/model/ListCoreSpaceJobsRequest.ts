

export class ListCoreSpaceJobsRequest {
    private 'space_id'?: string;
    public limit?: number;
    public offset?: number;
    public status?: ListCoreSpaceJobsRequestStatusEnum | string;
    private 'job_name'?: string;
    public constructor(spaceId?: string) { 
        this['space_id'] = spaceId;
    }
    public withSpaceId(spaceId: string): ListCoreSpaceJobsRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withLimit(limit: number): ListCoreSpaceJobsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCoreSpaceJobsRequest {
        this['offset'] = offset;
        return this;
    }
    public withStatus(status: ListCoreSpaceJobsRequestStatusEnum | string): ListCoreSpaceJobsRequest {
        this['status'] = status;
        return this;
    }
    public withJobName(jobName: string): ListCoreSpaceJobsRequest {
        this['job_name'] = jobName;
        return this;
    }
    public set jobName(jobName: string  | undefined) {
        this['job_name'] = jobName;
    }
    public get jobName(): string | undefined {
        return this['job_name'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreSpaceJobsRequestStatusEnum {
    RUNNING = 'running',
    SUCCESS = 'success',
    FAILED = 'failed'
}
