import { CoreGatewayCredentialProvider } from './CoreGatewayCredentialProvider';


export class CoreGatewayCredentialProviderConfiguration {
    private 'credential_provider_type'?: CoreGatewayCredentialProviderConfigurationCredentialProviderTypeEnum | string;
    private 'credential_provider'?: CoreGatewayCredentialProvider;
    public constructor(credentialProviderType?: string) { 
        this['credential_provider_type'] = credentialProviderType;
    }
    public withCredentialProviderType(credentialProviderType: CoreGatewayCredentialProviderConfigurationCredentialProviderTypeEnum | string): CoreGatewayCredentialProviderConfiguration {
        this['credential_provider_type'] = credentialProviderType;
        return this;
    }
    public set credentialProviderType(credentialProviderType: CoreGatewayCredentialProviderConfigurationCredentialProviderTypeEnum | string  | undefined) {
        this['credential_provider_type'] = credentialProviderType;
    }
    public get credentialProviderType(): CoreGatewayCredentialProviderConfigurationCredentialProviderTypeEnum | string | undefined {
        return this['credential_provider_type'];
    }
    public withCredentialProvider(credentialProvider: CoreGatewayCredentialProvider): CoreGatewayCredentialProviderConfiguration {
        this['credential_provider'] = credentialProvider;
        return this;
    }
    public set credentialProvider(credentialProvider: CoreGatewayCredentialProvider  | undefined) {
        this['credential_provider'] = credentialProvider;
    }
    public get credentialProvider(): CoreGatewayCredentialProvider | undefined {
        return this['credential_provider'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreGatewayCredentialProviderConfigurationCredentialProviderTypeEnum {
    IAM = 'iam',
    OAUTH = 'oauth',
    API_KEY = 'api_key'
}
