

export class ImageCountByAgentVersion {
    private 'agent_version'?: string;
    private 'os_type'?: string;
    public count?: number;
    public constructor() { 
    }
    public withAgentVersion(agentVersion: string): ImageCountByAgentVersion {
        this['agent_version'] = agentVersion;
        return this;
    }
    public set agentVersion(agentVersion: string  | undefined) {
        this['agent_version'] = agentVersion;
    }
    public get agentVersion(): string | undefined {
        return this['agent_version'];
    }
    public withOsType(osType: string): ImageCountByAgentVersion {
        this['os_type'] = osType;
        return this;
    }
    public set osType(osType: string  | undefined) {
        this['os_type'] = osType;
    }
    public get osType(): string | undefined {
        return this['os_type'];
    }
    public withCount(count: number): ImageCountByAgentVersion {
        this['count'] = count;
        return this;
    }
}