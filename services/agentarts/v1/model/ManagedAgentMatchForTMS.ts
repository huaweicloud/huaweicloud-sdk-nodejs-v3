

export class ManagedAgentMatchForTMS {
    public key?: ManagedAgentMatchForTMSKeyEnum | string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: ManagedAgentMatchForTMSKeyEnum | string): ManagedAgentMatchForTMS {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): ManagedAgentMatchForTMS {
        this['value'] = value;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ManagedAgentMatchForTMSKeyEnum {
    RESOURCE_NAME = 'resource_name'
}
