

export class CoreGatewayOAuthCredentialProvider {
    private 'provider_name'?: string;
    private 'grant_type'?: CoreGatewayOAuthCredentialProviderGrantTypeEnum | string;
    public scopes?: Array<string>;
    private 'default_return_url'?: string;
    private 'custom_parameters'?: { [key: string]: string; };
    public constructor(providerName?: string, grantType?: string) { 
        this['provider_name'] = providerName;
        this['grant_type'] = grantType;
    }
    public withProviderName(providerName: string): CoreGatewayOAuthCredentialProvider {
        this['provider_name'] = providerName;
        return this;
    }
    public set providerName(providerName: string  | undefined) {
        this['provider_name'] = providerName;
    }
    public get providerName(): string | undefined {
        return this['provider_name'];
    }
    public withGrantType(grantType: CoreGatewayOAuthCredentialProviderGrantTypeEnum | string): CoreGatewayOAuthCredentialProvider {
        this['grant_type'] = grantType;
        return this;
    }
    public set grantType(grantType: CoreGatewayOAuthCredentialProviderGrantTypeEnum | string  | undefined) {
        this['grant_type'] = grantType;
    }
    public get grantType(): CoreGatewayOAuthCredentialProviderGrantTypeEnum | string | undefined {
        return this['grant_type'];
    }
    public withScopes(scopes: Array<string>): CoreGatewayOAuthCredentialProvider {
        this['scopes'] = scopes;
        return this;
    }
    public withDefaultReturnUrl(defaultReturnUrl: string): CoreGatewayOAuthCredentialProvider {
        this['default_return_url'] = defaultReturnUrl;
        return this;
    }
    public set defaultReturnUrl(defaultReturnUrl: string  | undefined) {
        this['default_return_url'] = defaultReturnUrl;
    }
    public get defaultReturnUrl(): string | undefined {
        return this['default_return_url'];
    }
    public withCustomParameters(customParameters: { [key: string]: string; }): CoreGatewayOAuthCredentialProvider {
        this['custom_parameters'] = customParameters;
        return this;
    }
    public set customParameters(customParameters: { [key: string]: string; }  | undefined) {
        this['custom_parameters'] = customParameters;
    }
    public get customParameters(): { [key: string]: string; } | undefined {
        return this['custom_parameters'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreGatewayOAuthCredentialProviderGrantTypeEnum {
    CLIENT_CREDENTIALS = 'client_credentials',
    AUTHORIZATION_CODE = 'authorization_code'
}
