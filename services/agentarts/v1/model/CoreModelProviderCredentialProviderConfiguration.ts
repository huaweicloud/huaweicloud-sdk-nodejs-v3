import { CoreModelProviderCredentialProvider } from './CoreModelProviderCredentialProvider';


export class CoreModelProviderCredentialProviderConfiguration {
    private 'credential_provider_type'?: CoreModelProviderCredentialProviderConfigurationCredentialProviderTypeEnum | string;
    private 'credential_provider'?: CoreModelProviderCredentialProvider;
    public constructor(credentialProviderType?: string) { 
        this['credential_provider_type'] = credentialProviderType;
    }
    public withCredentialProviderType(credentialProviderType: CoreModelProviderCredentialProviderConfigurationCredentialProviderTypeEnum | string): CoreModelProviderCredentialProviderConfiguration {
        this['credential_provider_type'] = credentialProviderType;
        return this;
    }
    public set credentialProviderType(credentialProviderType: CoreModelProviderCredentialProviderConfigurationCredentialProviderTypeEnum | string  | undefined) {
        this['credential_provider_type'] = credentialProviderType;
    }
    public get credentialProviderType(): CoreModelProviderCredentialProviderConfigurationCredentialProviderTypeEnum | string | undefined {
        return this['credential_provider_type'];
    }
    public withCredentialProvider(credentialProvider: CoreModelProviderCredentialProvider): CoreModelProviderCredentialProviderConfiguration {
        this['credential_provider'] = credentialProvider;
        return this;
    }
    public set credentialProvider(credentialProvider: CoreModelProviderCredentialProvider  | undefined) {
        this['credential_provider'] = credentialProvider;
    }
    public get credentialProvider(): CoreModelProviderCredentialProvider | undefined {
        return this['credential_provider'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreModelProviderCredentialProviderConfigurationCredentialProviderTypeEnum {
    IAM = 'iam',
    API_KEY = 'api_key'
}
