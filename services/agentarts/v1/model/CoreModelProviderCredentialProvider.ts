import { CoreGatewayApiKeyCredentialProvider } from './CoreGatewayApiKeyCredentialProvider';
import { CoreGatewayIamCredentialProvider } from './CoreGatewayIamCredentialProvider';


export class CoreModelProviderCredentialProvider {
    private 'api_key_credential_provider'?: CoreGatewayApiKeyCredentialProvider;
    private 'iam_credential_provider'?: CoreGatewayIamCredentialProvider;
    public constructor() { 
    }
    public withApiKeyCredentialProvider(apiKeyCredentialProvider: CoreGatewayApiKeyCredentialProvider): CoreModelProviderCredentialProvider {
        this['api_key_credential_provider'] = apiKeyCredentialProvider;
        return this;
    }
    public set apiKeyCredentialProvider(apiKeyCredentialProvider: CoreGatewayApiKeyCredentialProvider  | undefined) {
        this['api_key_credential_provider'] = apiKeyCredentialProvider;
    }
    public get apiKeyCredentialProvider(): CoreGatewayApiKeyCredentialProvider | undefined {
        return this['api_key_credential_provider'];
    }
    public withIamCredentialProvider(iamCredentialProvider: CoreGatewayIamCredentialProvider): CoreModelProviderCredentialProvider {
        this['iam_credential_provider'] = iamCredentialProvider;
        return this;
    }
    public set iamCredentialProvider(iamCredentialProvider: CoreGatewayIamCredentialProvider  | undefined) {
        this['iam_credential_provider'] = iamCredentialProvider;
    }
    public get iamCredentialProvider(): CoreGatewayIamCredentialProvider | undefined {
        return this['iam_credential_provider'];
    }
}