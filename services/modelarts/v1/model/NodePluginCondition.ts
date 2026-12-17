

export class NodePluginCondition {
    public name?: string;
    public version?: string;
    public phase?: string;
    public reason?: string;
    public constructor() { 
    }
    public withName(name: string): NodePluginCondition {
        this['name'] = name;
        return this;
    }
    public withVersion(version: string): NodePluginCondition {
        this['version'] = version;
        return this;
    }
    public withPhase(phase: string): NodePluginCondition {
        this['phase'] = phase;
        return this;
    }
    public withReason(reason: string): NodePluginCondition {
        this['reason'] = reason;
        return this;
    }
}