

export class OpsThirdPartyAgentDataMatchCondition {
    public key?: string;
    public value?: string;
    public constructor(key?: string, value?: string) { 
        this['key'] = key;
        this['value'] = value;
    }
    public withKey(key: string): OpsThirdPartyAgentDataMatchCondition {
        this['key'] = key;
        return this;
    }
    public withValue(value: string): OpsThirdPartyAgentDataMatchCondition {
        this['value'] = value;
        return this;
    }
}