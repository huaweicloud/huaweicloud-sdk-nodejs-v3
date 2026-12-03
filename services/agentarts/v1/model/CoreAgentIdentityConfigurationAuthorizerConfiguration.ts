import { CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwt } from './CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwt';
import { CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuth } from './CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuth';
import { CoreRunIamAuthorizerConfiguration } from './CoreRunIamAuthorizerConfiguration';


export class CoreAgentIdentityConfigurationAuthorizerConfiguration {
    public urn?: string;
    private 'custom_jwt'?: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwt;
    private 'key_auth'?: CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuth;
    private 'iam_auth'?: CoreRunIamAuthorizerConfiguration;
    public constructor() { 
    }
    public withUrn(urn: string): CoreAgentIdentityConfigurationAuthorizerConfiguration {
        this['urn'] = urn;
        return this;
    }
    public withCustomJwt(customJwt: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwt): CoreAgentIdentityConfigurationAuthorizerConfiguration {
        this['custom_jwt'] = customJwt;
        return this;
    }
    public set customJwt(customJwt: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwt  | undefined) {
        this['custom_jwt'] = customJwt;
    }
    public get customJwt(): CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwt | undefined {
        return this['custom_jwt'];
    }
    public withKeyAuth(keyAuth: CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuth): CoreAgentIdentityConfigurationAuthorizerConfiguration {
        this['key_auth'] = keyAuth;
        return this;
    }
    public set keyAuth(keyAuth: CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuth  | undefined) {
        this['key_auth'] = keyAuth;
    }
    public get keyAuth(): CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuth | undefined {
        return this['key_auth'];
    }
    public withIamAuth(iamAuth: CoreRunIamAuthorizerConfiguration): CoreAgentIdentityConfigurationAuthorizerConfiguration {
        this['iam_auth'] = iamAuth;
        return this;
    }
    public set iamAuth(iamAuth: CoreRunIamAuthorizerConfiguration  | undefined) {
        this['iam_auth'] = iamAuth;
    }
    public get iamAuth(): CoreRunIamAuthorizerConfiguration | undefined {
        return this['iam_auth'];
    }
}