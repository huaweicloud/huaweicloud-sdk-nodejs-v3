import { GetCoreSpaceJobResponseBody } from './GetCoreSpaceJobResponseBody';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ResetCoreSpaceApiKeyResponse extends SdkResponse {
    public id?: string;
    private 'job_name'?: string;
    public status?: ResetCoreSpaceApiKeyResponseStatusEnum | string;
    private 'space_id'?: string;
    private 'error_code'?: string;
    private 'error_msg'?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public ext?: { [key: string]: object; };
    private 'key_id'?: string;
    private 'api_key'?: string;
    public constructor(id?: string, jobName?: string, status?: string) { 
        super();
        this['id'] = id;
        this['job_name'] = jobName;
        this['status'] = status;
    }
    public withId(id: string): ResetCoreSpaceApiKeyResponse {
        this['id'] = id;
        return this;
    }
    public withJobName(jobName: string): ResetCoreSpaceApiKeyResponse {
        this['job_name'] = jobName;
        return this;
    }
    public set jobName(jobName: string  | undefined) {
        this['job_name'] = jobName;
    }
    public get jobName(): string | undefined {
        return this['job_name'];
    }
    public withStatus(status: ResetCoreSpaceApiKeyResponseStatusEnum | string): ResetCoreSpaceApiKeyResponse {
        this['status'] = status;
        return this;
    }
    public withSpaceId(spaceId: string): ResetCoreSpaceApiKeyResponse {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withErrorCode(errorCode: string): ResetCoreSpaceApiKeyResponse {
        this['error_code'] = errorCode;
        return this;
    }
    public set errorCode(errorCode: string  | undefined) {
        this['error_code'] = errorCode;
    }
    public get errorCode(): string | undefined {
        return this['error_code'];
    }
    public withErrorMsg(errorMsg: string): ResetCoreSpaceApiKeyResponse {
        this['error_msg'] = errorMsg;
        return this;
    }
    public set errorMsg(errorMsg: string  | undefined) {
        this['error_msg'] = errorMsg;
    }
    public get errorMsg(): string | undefined {
        return this['error_msg'];
    }
    public withCreatedAt(createdAt: Date): ResetCoreSpaceApiKeyResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): ResetCoreSpaceApiKeyResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withExt(ext: { [key: string]: object; }): ResetCoreSpaceApiKeyResponse {
        this['ext'] = ext;
        return this;
    }
    public withKeyId(keyId: string): ResetCoreSpaceApiKeyResponse {
        this['key_id'] = keyId;
        return this;
    }
    public set keyId(keyId: string  | undefined) {
        this['key_id'] = keyId;
    }
    public get keyId(): string | undefined {
        return this['key_id'];
    }
    public withApiKey(apiKey: string): ResetCoreSpaceApiKeyResponse {
        this['api_key'] = apiKey;
        return this;
    }
    public set apiKey(apiKey: string  | undefined) {
        this['api_key'] = apiKey;
    }
    public get apiKey(): string | undefined {
        return this['api_key'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ResetCoreSpaceApiKeyResponseStatusEnum {
    RUNNING = 'running',
    SUCCESS = 'success',
    FAILED = 'failed'
}
