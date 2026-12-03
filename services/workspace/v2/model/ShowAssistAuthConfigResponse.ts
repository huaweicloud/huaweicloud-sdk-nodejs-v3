import { OtpConfigInfo } from './OtpConfigInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowAssistAuthConfigResponse extends SdkResponse {
    private 'otp_config_info'?: OtpConfigInfo;
    private 'main_auth_config_id'?: string;
    private 'config_id'?: string;
    public name?: string;
    public priority?: number;
    private 'auth_type'?: string;
    private 'access_mode'?: string;
    public description?: string;
    public enabled?: boolean;
    public constructor() { 
        super();
    }
    public withOtpConfigInfo(otpConfigInfo: OtpConfigInfo): ShowAssistAuthConfigResponse {
        this['otp_config_info'] = otpConfigInfo;
        return this;
    }
    public set otpConfigInfo(otpConfigInfo: OtpConfigInfo  | undefined) {
        this['otp_config_info'] = otpConfigInfo;
    }
    public get otpConfigInfo(): OtpConfigInfo | undefined {
        return this['otp_config_info'];
    }
    public withMainAuthConfigId(mainAuthConfigId: string): ShowAssistAuthConfigResponse {
        this['main_auth_config_id'] = mainAuthConfigId;
        return this;
    }
    public set mainAuthConfigId(mainAuthConfigId: string  | undefined) {
        this['main_auth_config_id'] = mainAuthConfigId;
    }
    public get mainAuthConfigId(): string | undefined {
        return this['main_auth_config_id'];
    }
    public withConfigId(configId: string): ShowAssistAuthConfigResponse {
        this['config_id'] = configId;
        return this;
    }
    public set configId(configId: string  | undefined) {
        this['config_id'] = configId;
    }
    public get configId(): string | undefined {
        return this['config_id'];
    }
    public withName(name: string): ShowAssistAuthConfigResponse {
        this['name'] = name;
        return this;
    }
    public withPriority(priority: number): ShowAssistAuthConfigResponse {
        this['priority'] = priority;
        return this;
    }
    public withAuthType(authType: string): ShowAssistAuthConfigResponse {
        this['auth_type'] = authType;
        return this;
    }
    public set authType(authType: string  | undefined) {
        this['auth_type'] = authType;
    }
    public get authType(): string | undefined {
        return this['auth_type'];
    }
    public withAccessMode(accessMode: string): ShowAssistAuthConfigResponse {
        this['access_mode'] = accessMode;
        return this;
    }
    public set accessMode(accessMode: string  | undefined) {
        this['access_mode'] = accessMode;
    }
    public get accessMode(): string | undefined {
        return this['access_mode'];
    }
    public withDescription(description: string): ShowAssistAuthConfigResponse {
        this['description'] = description;
        return this;
    }
    public withEnabled(enabled: boolean): ShowAssistAuthConfigResponse {
        this['enabled'] = enabled;
        return this;
    }
}