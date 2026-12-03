import { CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuthApiKeys } from './CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuthApiKeys';


export class CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuth {
    private 'api_keys'?: Array<CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuthApiKeys>;
    public constructor() { 
    }
    public withApiKeys(apiKeys: Array<CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuthApiKeys>): CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuth {
        this['api_keys'] = apiKeys;
        return this;
    }
    public set apiKeys(apiKeys: Array<CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuthApiKeys>  | undefined) {
        this['api_keys'] = apiKeys;
    }
    public get apiKeys(): Array<CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuthApiKeys> | undefined {
        return this['api_keys'];
    }
}