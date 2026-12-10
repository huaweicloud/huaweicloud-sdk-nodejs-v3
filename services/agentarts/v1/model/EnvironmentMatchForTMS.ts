

export class EnvironmentMatchForTMS {
    public key?: EnvironmentMatchForTMSKeyEnum | string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: EnvironmentMatchForTMSKeyEnum | string): EnvironmentMatchForTMS {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): EnvironmentMatchForTMS {
        this['value'] = value;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum EnvironmentMatchForTMSKeyEnum {
    RESOURCE_NAME = 'resource_name'
}
