

export class CoreRunTagItem {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): CoreRunTagItem {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreRunTagItem {
        this['value'] = value;
        return this;
    }
}