

export class HdaVersionStatistic {
    private 'agent_version'?: string;
    private 'os_type'?: string;
    private 'server_count'?: number;
    public constructor() { 
    }
    public withAgentVersion(agentVersion: string): HdaVersionStatistic {
        this['agent_version'] = agentVersion;
        return this;
    }
    public set agentVersion(agentVersion: string  | undefined) {
        this['agent_version'] = agentVersion;
    }
    public get agentVersion(): string | undefined {
        return this['agent_version'];
    }
    public withOsType(osType: string): HdaVersionStatistic {
        this['os_type'] = osType;
        return this;
    }
    public set osType(osType: string  | undefined) {
        this['os_type'] = osType;
    }
    public get osType(): string | undefined {
        return this['os_type'];
    }
    public withServerCount(serverCount: number): HdaVersionStatistic {
        this['server_count'] = serverCount;
        return this;
    }
    public set serverCount(serverCount: number  | undefined) {
        this['server_count'] = serverCount;
    }
    public get serverCount(): number | undefined {
        return this['server_count'];
    }
}