

export class ExportClientVersionUsersRequest {
    private 'client_version'?: string;
    private 'os_type'?: string;
    private 'user_name'?: string;
    private 'client_ip'?: string;
    private 'client_mac'?: string;
    private 'last_connect_time_start'?: string;
    private 'last_connect_time_end'?: string;
    public language?: ExportClientVersionUsersRequestLanguageEnum | string;
    public timezone?: string;
    public constructor(clientVersion?: string, osType?: string, language?: string) { 
        this['client_version'] = clientVersion;
        this['os_type'] = osType;
        this['language'] = language;
    }
    public withClientVersion(clientVersion: string): ExportClientVersionUsersRequest {
        this['client_version'] = clientVersion;
        return this;
    }
    public set clientVersion(clientVersion: string  | undefined) {
        this['client_version'] = clientVersion;
    }
    public get clientVersion(): string | undefined {
        return this['client_version'];
    }
    public withOsType(osType: string): ExportClientVersionUsersRequest {
        this['os_type'] = osType;
        return this;
    }
    public set osType(osType: string  | undefined) {
        this['os_type'] = osType;
    }
    public get osType(): string | undefined {
        return this['os_type'];
    }
    public withUserName(userName: string): ExportClientVersionUsersRequest {
        this['user_name'] = userName;
        return this;
    }
    public set userName(userName: string  | undefined) {
        this['user_name'] = userName;
    }
    public get userName(): string | undefined {
        return this['user_name'];
    }
    public withClientIp(clientIp: string): ExportClientVersionUsersRequest {
        this['client_ip'] = clientIp;
        return this;
    }
    public set clientIp(clientIp: string  | undefined) {
        this['client_ip'] = clientIp;
    }
    public get clientIp(): string | undefined {
        return this['client_ip'];
    }
    public withClientMac(clientMac: string): ExportClientVersionUsersRequest {
        this['client_mac'] = clientMac;
        return this;
    }
    public set clientMac(clientMac: string  | undefined) {
        this['client_mac'] = clientMac;
    }
    public get clientMac(): string | undefined {
        return this['client_mac'];
    }
    public withLastConnectTimeStart(lastConnectTimeStart: string): ExportClientVersionUsersRequest {
        this['last_connect_time_start'] = lastConnectTimeStart;
        return this;
    }
    public set lastConnectTimeStart(lastConnectTimeStart: string  | undefined) {
        this['last_connect_time_start'] = lastConnectTimeStart;
    }
    public get lastConnectTimeStart(): string | undefined {
        return this['last_connect_time_start'];
    }
    public withLastConnectTimeEnd(lastConnectTimeEnd: string): ExportClientVersionUsersRequest {
        this['last_connect_time_end'] = lastConnectTimeEnd;
        return this;
    }
    public set lastConnectTimeEnd(lastConnectTimeEnd: string  | undefined) {
        this['last_connect_time_end'] = lastConnectTimeEnd;
    }
    public get lastConnectTimeEnd(): string | undefined {
        return this['last_connect_time_end'];
    }
    public withLanguage(language: ExportClientVersionUsersRequestLanguageEnum | string): ExportClientVersionUsersRequest {
        this['language'] = language;
        return this;
    }
    public withTimezone(timezone: string): ExportClientVersionUsersRequest {
        this['timezone'] = timezone;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ExportClientVersionUsersRequestLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
