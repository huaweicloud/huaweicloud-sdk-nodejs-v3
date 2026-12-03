

export class HdaVersionFilter {
    private 'agent_version'?: string;
    private 'os_type'?: HdaVersionFilterOsTypeEnum | string;
    public constructor(agentVersion?: string, osType?: string) { 
        this['agent_version'] = agentVersion;
        this['os_type'] = osType;
    }
    public withAgentVersion(agentVersion: string): HdaVersionFilter {
        this['agent_version'] = agentVersion;
        return this;
    }
    public set agentVersion(agentVersion: string  | undefined) {
        this['agent_version'] = agentVersion;
    }
    public get agentVersion(): string | undefined {
        return this['agent_version'];
    }
    public withOsType(osType: HdaVersionFilterOsTypeEnum | string): HdaVersionFilter {
        this['os_type'] = osType;
        return this;
    }
    public set osType(osType: HdaVersionFilterOsTypeEnum | string  | undefined) {
        this['os_type'] = osType;
    }
    public get osType(): HdaVersionFilterOsTypeEnum | string | undefined {
        return this['os_type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum HdaVersionFilterOsTypeEnum {
    WINDOWS = 'Windows',
    LINUX = 'Linux'
}
