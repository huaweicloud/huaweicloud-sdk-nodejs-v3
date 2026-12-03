

export class OpsTasksTagForPostTMS {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): OpsTasksTagForPostTMS {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): OpsTasksTagForPostTMS {
        this['value'] = value;
        return this;
    }
}