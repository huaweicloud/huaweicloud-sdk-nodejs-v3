

export class AgentVersionOsType {
    private 'agent_version'?: string;
    private 'os_type'?: string;
    public constructor(agentVersion?: string, osType?: string) { 
        this['agent_version'] = agentVersion;
        this['os_type'] = osType;
    }
    public withAgentVersion(agentVersion: string): AgentVersionOsType {
        this['agent_version'] = agentVersion;
        return this;
    }
    public set agentVersion(agentVersion: string  | undefined) {
        this['agent_version'] = agentVersion;
    }
    public get agentVersion(): string | undefined {
        return this['agent_version'];
    }
    public withOsType(osType: string): AgentVersionOsType {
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