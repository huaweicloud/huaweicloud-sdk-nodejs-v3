import { CoreGatewayApiKeyCredentialProvider } from './CoreGatewayApiKeyCredentialProvider';
import { CoreGatewayIamCredentialProvider } from './CoreGatewayIamCredentialProvider';
import { CoreGatewayOAuthCredentialProvider } from './CoreGatewayOAuthCredentialProvider';


export class CoreGatewayCredentialProvider {
    private 'api_key_credential_provider'?: CoreGatewayApiKeyCredentialProvider;
    private 'oauth_credential_provider'?: CoreGatewayOAuthCredentialProvider;
    private 'iam_credential_provider'?: CoreGatewayIamCredentialProvider;
    public constructor() { 
    }
    public withApiKeyCredentialProvider(apiKeyCredentialProvider: CoreGatewayApiKeyCredentialProvider): CoreGatewayCredentialProvider {
        this['api_key_credential_provider'] = apiKeyCredentialProvider;
        return this;
    }
    public set apiKeyCredentialProvider(apiKeyCredentialProvider: CoreGatewayApiKeyCredentialProvider  | undefined) {
        this['api_key_credential_provider'] = apiKeyCredentialProvider;
    }
    public get apiKeyCredentialProvider(): CoreGatewayApiKeyCredentialProvider | undefined {
        return this['api_key_credential_provider'];
    }
    public withOauthCredentialProvider(oauthCredentialProvider: CoreGatewayOAuthCredentialProvider): CoreGatewayCredentialProvider {
        this['oauth_credential_provider'] = oauthCredentialProvider;
        return this;
    }
    public set oauthCredentialProvider(oauthCredentialProvider: CoreGatewayOAuthCredentialProvider  | undefined) {
        this['oauth_credential_provider'] = oauthCredentialProvider;
    }
    public get oauthCredentialProvider(): CoreGatewayOAuthCredentialProvider | undefined {
        return this['oauth_credential_provider'];
    }
    public withIamCredentialProvider(iamCredentialProvider: CoreGatewayIamCredentialProvider): CoreGatewayCredentialProvider {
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