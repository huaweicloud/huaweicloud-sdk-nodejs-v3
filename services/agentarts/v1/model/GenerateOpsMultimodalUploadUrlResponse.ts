
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class GenerateOpsMultimodalUploadUrlResponse extends SdkResponse {
    private 'upload_url'?: string;
    private 'obs_path'?: string;
    public constructor() { 
        super();
    }
    public withUploadUrl(uploadUrl: string): GenerateOpsMultimodalUploadUrlResponse {
        this['upload_url'] = uploadUrl;
        return this;
    }
    public set uploadUrl(uploadUrl: string  | undefined) {
        this['upload_url'] = uploadUrl;
    }
    public get uploadUrl(): string | undefined {
        return this['upload_url'];
    }
    public withObsPath(obsPath: string): GenerateOpsMultimodalUploadUrlResponse {
        this['obs_path'] = obsPath;
        return this;
    }
    public set obsPath(obsPath: string  | undefined) {
        this['obs_path'] = obsPath;
    }
    public get obsPath(): string | undefined {
        return this['obs_path'];
    }
}