

export class ClientVersionStatistic {
    private 'client_version'?: string;
    private 'os_type'?: string;
    private 'user_count'?: number;
    public constructor(clientVersion?: string, osType?: string, userCount?: number) { 
        this['client_version'] = clientVersion;
        this['os_type'] = osType;
        this['user_count'] = userCount;
    }
    public withClientVersion(clientVersion: string): ClientVersionStatistic {
        this['client_version'] = clientVersion;
        return this;
    }
    public set clientVersion(clientVersion: string  | undefined) {
        this['client_version'] = clientVersion;
    }
    public get clientVersion(): string | undefined {
        return this['client_version'];
    }
    public withOsType(osType: string): ClientVersionStatistic {
        this['os_type'] = osType;
        return this;
    }
    public set osType(osType: string  | undefined) {
        this['os_type'] = osType;
    }
    public get osType(): string | undefined {
        return this['os_type'];
    }
    public withUserCount(userCount: number): ClientVersionStatistic {
        this['user_count'] = userCount;
        return this;
    }
    public set userCount(userCount: number  | undefined) {
        this['user_count'] = userCount;
    }
    public get userCount(): number | undefined {
        return this['user_count'];
    }
}