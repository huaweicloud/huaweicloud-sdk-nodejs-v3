import { CoreAgentIdentityConfigurationAuthorizerConfiguration } from './CoreAgentIdentityConfigurationAuthorizerConfiguration';


export class CoreAgentIdentityConfiguration {
    private 'authorizer_type'?: CoreAgentIdentityConfigurationAuthorizerTypeEnum | string;
    private 'authorizer_configuration'?: CoreAgentIdentityConfigurationAuthorizerConfiguration;
    public constructor(authorizerType?: string) { 
        this['authorizer_type'] = authorizerType;
    }
    public withAuthorizerType(authorizerType: CoreAgentIdentityConfigurationAuthorizerTypeEnum | string): CoreAgentIdentityConfiguration {
        this['authorizer_type'] = authorizerType;
        return this;
    }
    public set authorizerType(authorizerType: CoreAgentIdentityConfigurationAuthorizerTypeEnum | string  | undefined) {
        this['authorizer_type'] = authorizerType;
    }
    public get authorizerType(): CoreAgentIdentityConfigurationAuthorizerTypeEnum | string | undefined {
        return this['authorizer_type'];
    }
    public withAuthorizerConfiguration(authorizerConfiguration: CoreAgentIdentityConfigurationAuthorizerConfiguration): CoreAgentIdentityConfiguration {
        this['authorizer_configuration'] = authorizerConfiguration;
        return this;
    }
    public set authorizerConfiguration(authorizerConfiguration: CoreAgentIdentityConfigurationAuthorizerConfiguration  | undefined) {
        this['authorizer_configuration'] = authorizerConfiguration;
    }
    public get authorizerConfiguration(): CoreAgentIdentityConfigurationAuthorizerConfiguration | undefined {
        return this['authorizer_configuration'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreAgentIdentityConfigurationAuthorizerTypeEnum {
    IAM = 'IAM',
    CUSTOM_JWT = 'CUSTOM_JWT',
    API_KEY = 'API_KEY'
}
