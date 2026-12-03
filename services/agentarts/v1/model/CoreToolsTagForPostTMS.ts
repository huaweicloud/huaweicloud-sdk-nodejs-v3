

export class CoreToolsTagForPostTMS {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): CoreToolsTagForPostTMS {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreToolsTagForPostTMS {
        this['value'] = value;
        return this;
    }
}