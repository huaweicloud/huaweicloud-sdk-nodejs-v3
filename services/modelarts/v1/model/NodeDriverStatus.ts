

export class NodeDriverStatus {
    public version?: string;
    public phase?: string;
    public constructor(version?: string, phase?: string) { 
        this['version'] = version;
        this['phase'] = phase;
    }
    public withVersion(version: string): NodeDriverStatus {
        this['version'] = version;
        return this;
    }
    public withPhase(phase: string): NodeDriverStatus {
        this['phase'] = phase;
        return this;
    }
}