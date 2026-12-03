import { AuthAssistEnum } from './AuthAssistEnum';
import { OtpConfigInfo } from './OtpConfigInfo';


export class AssistAuthMethodConfigRequest {
    private 'auth_type'?: AuthAssistEnum;
    private 'otp_config_info'?: OtpConfigInfo;
    private 'config_id'?: string;
    public name?: string;
    public priority?: number;
    private 'access_mode'?: string;
    public description?: string;
    public enabled?: boolean;
    public constructor() { 
    }
    public withAuthType(authType: AuthAssistEnum): AssistAuthMethodConfigRequest {
        this['auth_type'] = authType;
        return this;
    }
    public set authType(authType: AuthAssistEnum  | undefined) {
        this['auth_type'] = authType;
    }
    public get authType(): AuthAssistEnum | undefined {
        return this['auth_type'];
    }
    public withOtpConfigInfo(otpConfigInfo: OtpConfigInfo): AssistAuthMethodConfigRequest {
        this['otp_config_info'] = otpConfigInfo;
        return this;
    }
    public set otpConfigInfo(otpConfigInfo: OtpConfigInfo  | undefined) {
        this['otp_config_info'] = otpConfigInfo;
    }
    public get otpConfigInfo(): OtpConfigInfo | undefined {
        return this['otp_config_info'];
    }
    public withConfigId(configId: string): AssistAuthMethodConfigRequest {
        this['config_id'] = configId;
        return this;
    }
    public set configId(configId: string  | undefined) {
        this['config_id'] = configId;
    }
    public get configId(): string | undefined {
        return this['config_id'];
    }
    public withName(name: string): AssistAuthMethodConfigRequest {
        this['name'] = name;
        return this;
    }
    public withPriority(priority: number): AssistAuthMethodConfigRequest {
        this['priority'] = priority;
        return this;
    }
    public withAccessMode(accessMode: string): AssistAuthMethodConfigRequest {
        this['access_mode'] = accessMode;
        return this;
    }
    public set accessMode(accessMode: string  | undefined) {
        this['access_mode'] = accessMode;
    }
    public get accessMode(): string | undefined {
        return this['access_mode'];
    }
    public withDescription(description: string): AssistAuthMethodConfigRequest {
        this['description'] = description;
        return this;
    }
    public withEnabled(enabled: boolean): AssistAuthMethodConfigRequest {
        this['enabled'] = enabled;
        return this;
    }
}