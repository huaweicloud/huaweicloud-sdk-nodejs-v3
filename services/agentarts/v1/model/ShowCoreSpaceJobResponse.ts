import { GetCoreSpaceJobResponseBody } from './GetCoreSpaceJobResponseBody';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCoreSpaceJobResponse extends SdkResponse {
    public id?: string;
    private 'job_name'?: string;
    public status?: ShowCoreSpaceJobResponseStatusEnum | string;
    private 'space_id'?: string;
    private 'error_code'?: string;
    private 'error_msg'?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public ext?: { [key: string]: object; };
    public constructor(id?: string, jobName?: string, status?: string) { 
        super();
        this['id'] = id;
        this['job_name'] = jobName;
        this['status'] = status;
    }
    public withId(id: string): ShowCoreSpaceJobResponse {
        this['id'] = id;
        return this;
    }
    public withJobName(jobName: string): ShowCoreSpaceJobResponse {
        this['job_name'] = jobName;
        return this;
    }
    public set jobName(jobName: string  | undefined) {
        this['job_name'] = jobName;
    }
    public get jobName(): string | undefined {
        return this['job_name'];
    }
    public withStatus(status: ShowCoreSpaceJobResponseStatusEnum | string): ShowCoreSpaceJobResponse {
        this['status'] = status;
        return this;
    }
    public withSpaceId(spaceId: string): ShowCoreSpaceJobResponse {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withErrorCode(errorCode: string): ShowCoreSpaceJobResponse {
        this['error_code'] = errorCode;
        return this;
    }
    public set errorCode(errorCode: string  | undefined) {
        this['error_code'] = errorCode;
    }
    public get errorCode(): string | undefined {
        return this['error_code'];
    }
    public withErrorMsg(errorMsg: string): ShowCoreSpaceJobResponse {
        this['error_msg'] = errorMsg;
        return this;
    }
    public set errorMsg(errorMsg: string  | undefined) {
        this['error_msg'] = errorMsg;
    }
    public get errorMsg(): string | undefined {
        return this['error_msg'];
    }
    public withCreatedAt(createdAt: Date): ShowCoreSpaceJobResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): ShowCoreSpaceJobResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withExt(ext: { [key: string]: object; }): ShowCoreSpaceJobResponse {
        this['ext'] = ext;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowCoreSpaceJobResponseStatusEnum {
    RUNNING = 'running',
    SUCCESS = 'success',
    FAILED = 'failed'
}
