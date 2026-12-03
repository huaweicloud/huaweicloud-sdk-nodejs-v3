

export class OpsThirdPartyAgentKeyValuePair {
    public key?: string;
    public value?: string;
    public description?: string;
    public constructor(key?: string) { 
        this['key'] = key;
    }
    public withKey(key: string): OpsThirdPartyAgentKeyValuePair {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): OpsThirdPartyAgentKeyValuePair {
        this['value'] = value;
        return this;
    }
    public withDescription(description: string): OpsThirdPartyAgentKeyValuePair {
        this['description'] = description;
        return this;
    }
}