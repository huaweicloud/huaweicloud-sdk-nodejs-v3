

export class CoreRunTagForTMS {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): CoreRunTagForTMS {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreRunTagForTMS {
        this['value'] = value;
        return this;
    }
}