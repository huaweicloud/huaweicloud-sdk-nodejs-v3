

export class CoreSpaceTag {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): CoreSpaceTag {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreSpaceTag {
        this['value'] = value;
        return this;
    }
}