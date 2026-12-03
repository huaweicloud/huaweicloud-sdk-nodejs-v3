

export class ListClientVersionUsersRequest {
    private 'client_version'?: string;
    private 'os_type'?: string;
    private 'user_name'?: string;
    private 'client_ip'?: string;
    private 'client_mac'?: string;
    private 'last_connect_time_start'?: string;
    private 'last_connect_time_end'?: string;
    public offset?: number;
    public limit?: number;
    public timezone?: string;
    public constructor(clientVersion?: string, osType?: string) { 
        this['client_version'] = clientVersion;
        this['os_type'] = osType;
    }
    public withClientVersion(clientVersion: string): ListClientVersionUsersRequest {
        this['client_version'] = clientVersion;
        return this;
    }
    public set clientVersion(clientVersion: string  | undefined) {
        this['client_version'] = clientVersion;
    }
    public get clientVersion(): string | undefined {
        return this['client_version'];
    }
    public withOsType(osType: string): ListClientVersionUsersRequest {
        this['os_type'] = osType;
        return this;
    }
    public set osType(osType: string  | undefined) {
        this['os_type'] = osType;
    }
    public get osType(): string | undefined {
        return this['os_type'];
    }
    public withUserName(userName: string): ListClientVersionUsersRequest {
        this['user_name'] = userName;
        return this;
    }
    public set userName(userName: string  | undefined) {
        this['user_name'] = userName;
    }
    public get userName(): string | undefined {
        return this['user_name'];
    }
    public withClientIp(clientIp: string): ListClientVersionUsersRequest {
        this['client_ip'] = clientIp;
        return this;
    }
    public set clientIp(clientIp: string  | undefined) {
        this['client_ip'] = clientIp;
    }
    public get clientIp(): string | undefined {
        return this['client_ip'];
    }
    public withClientMac(clientMac: string): ListClientVersionUsersRequest {
        this['client_mac'] = clientMac;
        return this;
    }
    public set clientMac(clientMac: string  | undefined) {
        this['client_mac'] = clientMac;
    }
    public get clientMac(): string | undefined {
        return this['client_mac'];
    }
    public withLastConnectTimeStart(lastConnectTimeStart: string): ListClientVersionUsersRequest {
        this['last_connect_time_start'] = lastConnectTimeStart;
        return this;
    }
    public set lastConnectTimeStart(lastConnectTimeStart: string  | undefined) {
        this['last_connect_time_start'] = lastConnectTimeStart;
    }
    public get lastConnectTimeStart(): string | undefined {
        return this['last_connect_time_start'];
    }
    public withLastConnectTimeEnd(lastConnectTimeEnd: string): ListClientVersionUsersRequest {
        this['last_connect_time_end'] = lastConnectTimeEnd;
        return this;
    }
    public set lastConnectTimeEnd(lastConnectTimeEnd: string  | undefined) {
        this['last_connect_time_end'] = lastConnectTimeEnd;
    }
    public get lastConnectTimeEnd(): string | undefined {
        return this['last_connect_time_end'];
    }
    public withOffset(offset: number): ListClientVersionUsersRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListClientVersionUsersRequest {
        this['limit'] = limit;
        return this;
    }
    public withTimezone(timezone: string): ListClientVersionUsersRequest {
        this['timezone'] = timezone;
        return this;
    }
}