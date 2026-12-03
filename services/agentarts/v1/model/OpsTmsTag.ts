

export class OpsTmsTag {
    public key?: string;
    public value?: string;
    public constructor() { 
    }
    public withKey(key: string): OpsTmsTag {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): OpsTmsTag {
        this['value'] = value;
        return this;
    }
}