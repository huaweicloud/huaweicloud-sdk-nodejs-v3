

export class ListServerHdaDetailsRequest {
    public offset?: number;
    public limit?: number;
    private 'server_id'?: string;
    private 'server_group_id'?: string;
    private 'server_name'?: string;
    private 'agent_version'?: string;
    private 'os_type'?: ListServerHdaDetailsRequestOsTypeEnum | string;
    public constructor() { 
    }
    public withOffset(offset: number): ListServerHdaDetailsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListServerHdaDetailsRequest {
        this['limit'] = limit;
        return this;
    }
    public withServerId(serverId: string): ListServerHdaDetailsRequest {
        this['server_id'] = serverId;
        return this;
    }
    public set serverId(serverId: string  | undefined) {
        this['server_id'] = serverId;
    }
    public get serverId(): string | undefined {
        return this['server_id'];
    }
    public withServerGroupId(serverGroupId: string): ListServerHdaDetailsRequest {
        this['server_group_id'] = serverGroupId;
        return this;
    }
    public set serverGroupId(serverGroupId: string  | undefined) {
        this['server_group_id'] = serverGroupId;
    }
    public get serverGroupId(): string | undefined {
        return this['server_group_id'];
    }
    public withServerName(serverName: string): ListServerHdaDetailsRequest {
        this['server_name'] = serverName;
        return this;
    }
    public set serverName(serverName: string  | undefined) {
        this['server_name'] = serverName;
    }
    public get serverName(): string | undefined {
        return this['server_name'];
    }
    public withAgentVersion(agentVersion: string): ListServerHdaDetailsRequest {
        this['agent_version'] = agentVersion;
        return this;
    }
    public set agentVersion(agentVersion: string  | undefined) {
        this['agent_version'] = agentVersion;
    }
    public get agentVersion(): string | undefined {
        return this['agent_version'];
    }
    public withOsType(osType: ListServerHdaDetailsRequestOsTypeEnum | string): ListServerHdaDetailsRequest {
        this['os_type'] = osType;
        return this;
    }
    public set osType(osType: ListServerHdaDetailsRequestOsTypeEnum | string  | undefined) {
        this['os_type'] = osType;
    }
    public get osType(): ListServerHdaDetailsRequestOsTypeEnum | string | undefined {
        return this['os_type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListServerHdaDetailsRequestOsTypeEnum {
    WINDOWS = 'Windows',
    LINUX = 'Linux'
}
