

export class CoreToolsTagForTMS {
    public key?: CoreToolsTagForTMSKeyEnum | string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: CoreToolsTagForTMSKeyEnum | string): CoreToolsTagForTMS {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): CoreToolsTagForTMS {
        this['value'] = value;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreToolsTagForTMSKeyEnum {
    RESOURCE_NAME = 'resource_name'
}
