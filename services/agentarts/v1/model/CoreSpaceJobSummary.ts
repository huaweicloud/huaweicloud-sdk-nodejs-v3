

export class CoreSpaceJobSummary {
    public id?: string;
    private 'job_name'?: string;
    public status?: CoreSpaceJobSummaryStatusEnum | string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    private 'space_id'?: string;
    private 'error_code'?: string;
    private 'error_msg'?: string;
    public constructor(id?: string, jobName?: string, status?: string, createdAt?: Date, updatedAt?: Date) { 
        this['id'] = id;
        this['job_name'] = jobName;
        this['status'] = status;
        this['created_at'] = createdAt;
        this['updated_at'] = updatedAt;
    }
    public withId(id: string): CoreSpaceJobSummary {
        this['id'] = id;
        return this;
    }
    public withJobName(jobName: string): CoreSpaceJobSummary {
        this['job_name'] = jobName;
        return this;
    }
    public set jobName(jobName: string  | undefined) {
        this['job_name'] = jobName;
    }
    public get jobName(): string | undefined {
        return this['job_name'];
    }
    public withStatus(status: CoreSpaceJobSummaryStatusEnum | string): CoreSpaceJobSummary {
        this['status'] = status;
        return this;
    }
    public withCreatedAt(createdAt: Date): CoreSpaceJobSummary {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreSpaceJobSummary {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withSpaceId(spaceId: string): CoreSpaceJobSummary {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withErrorCode(errorCode: string): CoreSpaceJobSummary {
        this['error_code'] = errorCode;
        return this;
    }
    public set errorCode(errorCode: string  | undefined) {
        this['error_code'] = errorCode;
    }
    public get errorCode(): string | undefined {
        return this['error_code'];
    }
    public withErrorMsg(errorMsg: string): CoreSpaceJobSummary {
        this['error_msg'] = errorMsg;
        return this;
    }
    public set errorMsg(errorMsg: string  | undefined) {
        this['error_msg'] = errorMsg;
    }
    public get errorMsg(): string | undefined {
        return this['error_msg'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreSpaceJobSummaryStatusEnum {
    RUNNING = 'running',
    SUCCESS = 'success',
    FAILED = 'failed'
}
