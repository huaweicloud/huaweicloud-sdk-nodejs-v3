

export class ClusterSpecOidcProvider {
    public oidcProviderEnabled?: boolean;
    public oidcProviderUrl?: string;
    public constructor() { 
    }
    public withOidcProviderEnabled(oidcProviderEnabled: boolean): ClusterSpecOidcProvider {
        this['oidcProviderEnabled'] = oidcProviderEnabled;
        return this;
    }
    public withOidcProviderUrl(oidcProviderUrl: string): ClusterSpecOidcProvider {
        this['oidcProviderUrl'] = oidcProviderUrl;
        return this;
    }
}