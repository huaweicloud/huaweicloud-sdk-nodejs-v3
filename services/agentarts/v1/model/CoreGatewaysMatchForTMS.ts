

export class CoreGatewaysMatchForTMS {
    public key?: CoreGatewaysMatchForTMSKeyEnum | string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: CoreGatewaysMatchForTMSKeyEnum | string): CoreGatewaysMatchForTMS {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreGatewaysMatchForTMS {
        this['value'] = value;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreGatewaysMatchForTMSKeyEnum {
    RESOURCE_NAME = 'resource_name'
}
