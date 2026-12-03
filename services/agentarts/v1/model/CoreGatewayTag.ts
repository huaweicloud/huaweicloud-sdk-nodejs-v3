

export class CoreGatewayTag {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): CoreGatewayTag {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreGatewayTag {
        this['value'] = value;
        return this;
    }
}