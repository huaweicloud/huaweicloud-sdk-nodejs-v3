import { CoreModelProviderCredentialProviderConfiguration } from './CoreModelProviderCredentialProviderConfiguration';


export class CoreModelProviderCredentialConfiguration {
    private 'provider_configuration'?: CoreModelProviderCredentialProviderConfiguration;
    public constructor() { 
    }
    public withProviderConfiguration(providerConfiguration: CoreModelProviderCredentialProviderConfiguration): CoreModelProviderCredentialConfiguration {
        this['provider_configuration'] = providerConfiguration;
        return this;
    }
    public set providerConfiguration(providerConfiguration: CoreModelProviderCredentialProviderConfiguration  | undefined) {
        this['provider_configuration'] = providerConfiguration;
    }
    public get providerConfiguration(): CoreModelProviderCredentialProviderConfiguration | undefined {
        return this['provider_configuration'];
    }
}