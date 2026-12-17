

export class TagReq {
    public key?: string;
    public value?: string;
    public constructor(key?: string) { 
        this['key'] = key;
    }
    public withKey(key: string): TagReq {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): TagReq {
        this['value'] = value;
        return this;
    }
}