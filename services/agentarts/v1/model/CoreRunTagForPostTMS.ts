

export class CoreRunTagForPostTMS {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): CoreRunTagForPostTMS {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreRunTagForPostTMS {
        this['value'] = value;
        return this;
    }
}