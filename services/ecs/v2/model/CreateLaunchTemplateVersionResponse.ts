
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateLaunchTemplateVersionResponse extends SdkResponse {
    private 'version_number'?: number;
    private 'version_id'?: string;
    private 'X-Request-Id'?: string;
    public constructor() { 
        super();
    }
    public withVersionNumber(versionNumber: number): CreateLaunchTemplateVersionResponse {
        this['version_number'] = versionNumber;
        return this;
    }
    public set versionNumber(versionNumber: number  | undefined) {
        this['version_number'] = versionNumber;
    }
    public get versionNumber(): number | undefined {
        return this['version_number'];
    }
    public withVersionId(versionId: string): CreateLaunchTemplateVersionResponse {
        this['version_id'] = versionId;
        return this;
    }
    public set versionId(versionId: string  | undefined) {
        this['version_id'] = versionId;
    }
    public get versionId(): string | undefined {
        return this['version_id'];
    }
    public withXRequestId(xRequestId: string): CreateLaunchTemplateVersionResponse {
        this['X-Request-Id'] = xRequestId;
        return this;
    }
    public set xRequestId(xRequestId: string  | undefined) {
        this['X-Request-Id'] = xRequestId;
    }
    public get xRequestId(): string | undefined {
        return this['X-Request-Id'];
    }
}