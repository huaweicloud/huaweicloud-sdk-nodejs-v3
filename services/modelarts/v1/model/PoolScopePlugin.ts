

export class PoolScopePlugin {
    public scope?: string;
    public plugins?: Array<string>;
    public externalDependency?: boolean;
    public supportRetry?: boolean;
    public reservedNetworkCidr?: Array<string>;
    public constructor(scope?: string) { 
        this['scope'] = scope;
    }
    public withScope(scope: string): PoolScopePlugin {
        this['scope'] = scope;
        return this;
    }
    public withPlugins(plugins: Array<string>): PoolScopePlugin {
        this['plugins'] = plugins;
        return this;
    }
    public withExternalDependency(externalDependency: boolean): PoolScopePlugin {
        this['externalDependency'] = externalDependency;
        return this;
    }
    public withSupportRetry(supportRetry: boolean): PoolScopePlugin {
        this['supportRetry'] = supportRetry;
        return this;
    }
    public withReservedNetworkCidr(reservedNetworkCidr: Array<string>): PoolScopePlugin {
        this['reservedNetworkCidr'] = reservedNetworkCidr;
        return this;
    }
}