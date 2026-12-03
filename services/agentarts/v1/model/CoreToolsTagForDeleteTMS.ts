

export class CoreToolsTagForDeleteTMS {
    public key?: string;
    public value?: string;
    public constructor(key?: string) { 
        this['key'] = key;
    }
    public withKey(key: string): CoreToolsTagForDeleteTMS {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreToolsTagForDeleteTMS {
        this['value'] = value;
        return this;
    }
}