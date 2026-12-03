

export class ManagedAgentTagValuesForTMS {
    public key?: string;
    public values?: Array<string>;
    public constructor(key?: string) { 
        this['key'] = key;
    }
    public withKey(key: string): ManagedAgentTagValuesForTMS {
        this['key'] = key;
        return this;
    }
    public withValues(values: Array<string>): ManagedAgentTagValuesForTMS {
        this['values'] = values;
        return this;
    }
}