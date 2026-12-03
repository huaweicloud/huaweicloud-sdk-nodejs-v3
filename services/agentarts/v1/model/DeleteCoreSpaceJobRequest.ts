

export class DeleteCoreSpaceJobRequest {
    private 'space_id'?: string;
    private 'job_id'?: string;
    public constructor(spaceId?: string, jobId?: string) { 
        this['space_id'] = spaceId;
        this['job_id'] = jobId;
    }
    public withSpaceId(spaceId: string): DeleteCoreSpaceJobRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withJobId(jobId: string): DeleteCoreSpaceJobRequest {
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