

export class CoreAgentTagItem {
    public key?: string;
    public value?: string;
    public constructor(key?: string) { 
        this['key'] = key;
    }
    public withKey(key: string): CoreAgentTagItem {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreAgentTagItem {
        this['value'] = value;
        return this;
    }
}