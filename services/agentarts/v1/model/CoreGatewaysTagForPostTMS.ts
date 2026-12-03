

export class CoreGatewaysTagForPostTMS {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): CoreGatewaysTagForPostTMS {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreGatewaysTagForPostTMS {
        this['value'] = value;
        return this;
    }
}