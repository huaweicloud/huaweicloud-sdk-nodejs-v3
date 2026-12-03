import { LoginCaptchaConfig } from './LoginCaptchaConfig';
import { RadiusGatewayConfigInfo } from './RadiusGatewayConfigInfo';
import { Saml2AuthConfig } from './Saml2AuthConfig';
import { ThirdGatewayConfigInfo } from './ThirdGatewayConfigInfo';
import { ThirdPartyAuthConfig } from './ThirdPartyAuthConfig';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowAuthConfigResponse extends SdkResponse {
    public id?: string;
    private 'auth_type'?: string;
    public enable?: boolean;
    private 'is_multi_domain_authenticate_enabled'?: boolean;
    private 'radius_gateway_config'?: RadiusGatewayConfigInfo;
    private 'third_party_auth_config'?: Array<ThirdPartyAuthConfig>;
    private 'emergency_login_mode'?: string;
    private 'sms_login_enabled'?: boolean;
    private 'login_captcha'?: LoginCaptchaConfig;
    private 'saml2_auth_config'?: Saml2AuthConfig;
    private 'third_gateway_config'?: ThirdGatewayConfigInfo;
    private 'ad_emergency_mode'?: string;
    public constructor() { 
        super();
    }
    public withId(id: string): ShowAuthConfigResponse {
        this['id'] = id;
        return this;
    }
    public withAuthType(authType: string): ShowAuthConfigResponse {
        this['auth_type'] = authType;
        return this;
    }
    public set authType(authType: string  | undefined) {
        this['auth_type'] = authType;
    }
    public get authType(): string | undefined {
        return this['auth_type'];
    }
    public withEnable(enable: boolean): ShowAuthConfigResponse {
        this['enable'] = enable;
        return this;
    }
    public withIsMultiDomainAuthenticateEnabled(isMultiDomainAuthenticateEnabled: boolean): ShowAuthConfigResponse {
        this['is_multi_domain_authenticate_enabled'] = isMultiDomainAuthenticateEnabled;
        return this;
    }
    public set isMultiDomainAuthenticateEnabled(isMultiDomainAuthenticateEnabled: boolean  | undefined) {
        this['is_multi_domain_authenticate_enabled'] = isMultiDomainAuthenticateEnabled;
    }
    public get isMultiDomainAuthenticateEnabled(): boolean | undefined {
        return this['is_multi_domain_authenticate_enabled'];
    }
    public withRadiusGatewayConfig(radiusGatewayConfig: RadiusGatewayConfigInfo): ShowAuthConfigResponse {
        this['radius_gateway_config'] = radiusGatewayConfig;
        return this;
    }
    public set radiusGatewayConfig(radiusGatewayConfig: RadiusGatewayConfigInfo  | undefined) {
        this['radius_gateway_config'] = radiusGatewayConfig;
    }
    public get radiusGatewayConfig(): RadiusGatewayConfigInfo | undefined {
        return this['radius_gateway_config'];
    }
    public withThirdPartyAuthConfig(thirdPartyAuthConfig: Array<ThirdPartyAuthConfig>): ShowAuthConfigResponse {
        this['third_party_auth_config'] = thirdPartyAuthConfig;
        return this;
    }
    public set thirdPartyAuthConfig(thirdPartyAuthConfig: Array<ThirdPartyAuthConfig>  | undefined) {
        this['third_party_auth_config'] = thirdPartyAuthConfig;
    }
    public get thirdPartyAuthConfig(): Array<ThirdPartyAuthConfig> | undefined {
        return this['third_party_auth_config'];
    }
    public withEmergencyLoginMode(emergencyLoginMode: string): ShowAuthConfigResponse {
        this['emergency_login_mode'] = emergencyLoginMode;
        return this;
    }
    public set emergencyLoginMode(emergencyLoginMode: string  | undefined) {
        this['emergency_login_mode'] = emergencyLoginMode;
    }
    public get emergencyLoginMode(): string | undefined {
        return this['emergency_login_mode'];
    }
    public withSmsLoginEnabled(smsLoginEnabled: boolean): ShowAuthConfigResponse {
        this['sms_login_enabled'] = smsLoginEnabled;
        return this;
    }
    public set smsLoginEnabled(smsLoginEnabled: boolean  | undefined) {
        this['sms_login_enabled'] = smsLoginEnabled;
    }
    public get smsLoginEnabled(): boolean | undefined {
        return this['sms_login_enabled'];
    }
    public withLoginCaptcha(loginCaptcha: LoginCaptchaConfig): ShowAuthConfigResponse {
        this['login_captcha'] = loginCaptcha;
        return this;
    }
    public set loginCaptcha(loginCaptcha: LoginCaptchaConfig  | undefined) {
        this['login_captcha'] = loginCaptcha;
    }
    public get loginCaptcha(): LoginCaptchaConfig | undefined {
        return this['login_captcha'];
    }
    public withSaml2AuthConfig(saml2AuthConfig: Saml2AuthConfig): ShowAuthConfigResponse {
        this['saml2_auth_config'] = saml2AuthConfig;
        return this;
    }
    public set saml2AuthConfig(saml2AuthConfig: Saml2AuthConfig  | undefined) {
        this['saml2_auth_config'] = saml2AuthConfig;
    }
    public get saml2AuthConfig(): Saml2AuthConfig | undefined {
        return this['saml2_auth_config'];
    }
    public withThirdGatewayConfig(thirdGatewayConfig: ThirdGatewayConfigInfo): ShowAuthConfigResponse {
        this['third_gateway_config'] = thirdGatewayConfig;
        return this;
    }
    public set thirdGatewayConfig(thirdGatewayConfig: ThirdGatewayConfigInfo  | undefined) {
        this['third_gateway_config'] = thirdGatewayConfig;
    }
    public get thirdGatewayConfig(): ThirdGatewayConfigInfo | undefined {
        return this['third_gateway_config'];
    }
    public withAdEmergencyMode(adEmergencyMode: string): ShowAuthConfigResponse {
        this['ad_emergency_mode'] = adEmergencyMode;
        return this;
    }
    public set adEmergencyMode(adEmergencyMode: string  | undefined) {
        this['ad_emergency_mode'] = adEmergencyMode;
    }
    public get adEmergencyMode(): string | undefined {
        return this['ad_emergency_mode'];
    }
}