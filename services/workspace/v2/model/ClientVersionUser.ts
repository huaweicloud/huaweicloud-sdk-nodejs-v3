

export class ClientVersionUser {
    private 'user_name'?: string;
    private 'client_version'?: string;
    public domain?: string;
    private 'os_type'?: string;
    private 'client_ip'?: string;
    private 'client_mac'?: string;
    private 'last_login_time'?: string;
    public constructor() { 
    }
    public withUserName(userName: string): ClientVersionUser {
        this['user_name'] = userName;
        return this;
    }
    public set userName(userName: string  | undefined) {
        this['user_name'] = userName;
    }
    public get userName(): string | undefined {
        return this['user_name'];
    }
    public withClientVersion(clientVersion: string): ClientVersionUser {
        this['client_version'] = clientVersion;
        return this;
    }
    public set clientVersion(clientVersion: string  | undefined) {
        this['client_version'] = clientVersion;
    }
    public get clientVersion(): string | undefined {
        return this['client_version'];
    }
    public withDomain(domain: string): ClientVersionUser {
        this['domain'] = domain;
        return this;
    }
    public withOsType(osType: string): ClientVersionUser {
        this['os_type'] = osType;
        return this;
    }
    public set osType(osType: string  | undefined) {
        this['os_type'] = osType;
    }
    public get osType(): string | undefined {
        return this['os_type'];
    }
    public withClientIp(clientIp: string): ClientVersionUser {
        this['client_ip'] = clientIp;
        return this;
    }
    public set clientIp(clientIp: string  | undefined) {
        this['client_ip'] = clientIp;
    }
    public get clientIp(): string | undefined {
        return this['client_ip'];
    }
    public withClientMac(clientMac: string): ClientVersionUser {
        this['client_mac'] = clientMac;
        return this;
    }
    public set clientMac(clientMac: string  | undefined) {
        this['client_mac'] = clientMac;
    }
    public get clientMac(): string | undefined {
        return this['client_mac'];
    }
    public withLastLoginTime(lastLoginTime: string): ClientVersionUser {
        this['last_login_time'] = lastLoginTime;
        return this;
    }
    public set lastLoginTime(lastLoginTime: string  | undefined) {
        this['last_login_time'] = lastLoginTime;
    }
    public get lastLoginTime(): string | undefined {
        return this['last_login_time'];
    }
}