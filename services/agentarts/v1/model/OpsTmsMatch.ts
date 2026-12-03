

export class OpsTmsMatch {
    public key?: string;
    public value?: string;
    public constructor() { 
    }
    public withKey(key: string): OpsTmsMatch {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): OpsTmsMatch {
        this['value'] = value;
        return this;
    }
}