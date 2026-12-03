

export class CoreRunTagItemResp {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): CoreRunTagItemResp {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreRunTagItemResp {
        this['value'] = value;
        return this;
    }
}