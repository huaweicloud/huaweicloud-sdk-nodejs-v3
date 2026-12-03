

export class CoreGatewayApiKeyCredentialProvider {
    private 'provider_name'?: string;
    private 'credential_location'?: CoreGatewayApiKeyCredentialProviderCredentialLocationEnum | string;
    private 'credential_parameter_name'?: string;
    private 'credential_prefix'?: string;
    public constructor(providerName?: string, credentialLocation?: string) { 
        this['provider_name'] = providerName;
        this['credential_location'] = credentialLocation;
    }
    public withProviderName(providerName: string): CoreGatewayApiKeyCredentialProvider {
        this['provider_name'] = providerName;
        return this;
    }
    public set providerName(providerName: string  | undefined) {
        this['provider_name'] = providerName;
    }
    public get providerName(): string | undefined {
        return this['provider_name'];
    }
    public withCredentialLocation(credentialLocation: CoreGatewayApiKeyCredentialProviderCredentialLocationEnum | string): CoreGatewayApiKeyCredentialProvider {
        this['credential_location'] = credentialLocation;
        return this;
    }
    public set credentialLocation(credentialLocation: CoreGatewayApiKeyCredentialProviderCredentialLocationEnum | string  | undefined) {
        this['credential_location'] = credentialLocation;
    }
    public get credentialLocation(): CoreGatewayApiKeyCredentialProviderCredentialLocationEnum | string | undefined {
        return this['credential_location'];
    }
    public withCredentialParameterName(credentialParameterName: string): CoreGatewayApiKeyCredentialProvider {
        this['credential_parameter_name'] = credentialParameterName;
        return this;
    }
    public set credentialParameterName(credentialParameterName: string  | undefined) {
        this['credential_parameter_name'] = credentialParameterName;
    }
    public get credentialParameterName(): string | undefined {
        return this['credential_parameter_name'];
    }
    public withCredentialPrefix(credentialPrefix: string): CoreGatewayApiKeyCredentialProvider {
        this['credential_prefix'] = credentialPrefix;
        return this;
    }
    public set credentialPrefix(credentialPrefix: string  | undefined) {
        this['credential_prefix'] = credentialPrefix;
    }
    public get credentialPrefix(): string | undefined {
        return this['credential_prefix'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreGatewayApiKeyCredentialProviderCredentialLocationEnum {
    HEADER = 'header',
    QUERY = 'query'
}
