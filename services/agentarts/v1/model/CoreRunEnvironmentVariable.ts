

export class CoreRunEnvironmentVariable {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): CoreRunEnvironmentVariable {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreRunEnvironmentVariable {
        this['value'] = value;
        return this;
    }
}