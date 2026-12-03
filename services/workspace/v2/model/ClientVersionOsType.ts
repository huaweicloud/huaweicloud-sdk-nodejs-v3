

export class ClientVersionOsType {
    private 'client_version'?: string;
    private 'os_type'?: string;
    public constructor(clientVersion?: string, osType?: string) { 
        this['client_version'] = clientVersion;
        this['os_type'] = osType;
    }
    public withClientVersion(clientVersion: string): ClientVersionOsType {
        this['client_version'] = clientVersion;
        return this;
    }
    public set clientVersion(clientVersion: string  | undefined) {
        this['client_version'] = clientVersion;
    }
    public get clientVersion(): string | undefined {
        return this['client_version'];
    }
    public withOsType(osType: string): ClientVersionOsType {
        this['os_type'] = osType;
        return this;
    }
    public set osType(osType: string  | undefined) {
        this['os_type'] = osType;
    }
    public get osType(): string | undefined {
        return this['os_type'];
    }
}