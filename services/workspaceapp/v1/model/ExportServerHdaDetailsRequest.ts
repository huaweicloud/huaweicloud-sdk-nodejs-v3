

export class ExportServerHdaDetailsRequest {
    private 'server_id'?: string;
    private 'server_group_id'?: string;
    private 'server_name'?: string;
    private 'agent_version'?: string;
    private 'os_type'?: ExportServerHdaDetailsRequestOsTypeEnum | string;
    public language?: ExportServerHdaDetailsRequestLanguageEnum | string;
    public constructor() { 
    }
    public withServerId(serverId: string): ExportServerHdaDetailsRequest {
        this['server_id'] = serverId;
        return this;
    }
    public set serverId(serverId: string  | undefined) {
        this['server_id'] = serverId;
    }
    public get serverId(): string | undefined {
        return this['server_id'];
    }
    public withServerGroupId(serverGroupId: string): ExportServerHdaDetailsRequest {
        this['server_group_id'] = serverGroupId;
        return this;
    }
    public set serverGroupId(serverGroupId: string  | undefined) {
        this['server_group_id'] = serverGroupId;
    }
    public get serverGroupId(): string | undefined {
        return this['server_group_id'];
    }
    public withServerName(serverName: string): ExportServerHdaDetailsRequest {
        this['server_name'] = serverName;
        return this;
    }
    public set serverName(serverName: string  | undefined) {
        this['server_name'] = serverName;
    }
    public get serverName(): string | undefined {
        return this['server_name'];
    }
    public withAgentVersion(agentVersion: string): ExportServerHdaDetailsRequest {
        this['agent_version'] = agentVersion;
        return this;
    }
    public set agentVersion(agentVersion: string  | undefined) {
        this['agent_version'] = agentVersion;
    }
    public get agentVersion(): string | undefined {
        return this['agent_version'];
    }
    public withOsType(osType: ExportServerHdaDetailsRequestOsTypeEnum | string): ExportServerHdaDetailsRequest {
        this['os_type'] = osType;
        return this;
    }
    public set osType(osType: ExportServerHdaDetailsRequestOsTypeEnum | string  | undefined) {
        this['os_type'] = osType;
    }
    public get osType(): ExportServerHdaDetailsRequestOsTypeEnum | string | undefined {
        return this['os_type'];
    }
    public withLanguage(language: ExportServerHdaDetailsRequestLanguageEnum | string): ExportServerHdaDetailsRequest {
        this['language'] = language;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ExportServerHdaDetailsRequestOsTypeEnum {
    WINDOWS = 'Windows',
    LINUX = 'Linux'
}
/**
    * @export
    * @enum {string}
    */
export enum ExportServerHdaDetailsRequestLanguageEnum {
    ZH_CN = 'zh-cn',
    EN_US = 'en-us'
}
