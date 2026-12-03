

export class CoreRunEnvironmentVariableResp {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): CoreRunEnvironmentVariableResp {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreRunEnvironmentVariableResp {
        this['value'] = value;
        return this;
    }
}