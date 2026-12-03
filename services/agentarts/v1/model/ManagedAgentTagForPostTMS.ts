

export class ManagedAgentTagForPostTMS {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): ManagedAgentTagForPostTMS {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): ManagedAgentTagForPostTMS {
        this['value'] = value;
        return this;
    }
}