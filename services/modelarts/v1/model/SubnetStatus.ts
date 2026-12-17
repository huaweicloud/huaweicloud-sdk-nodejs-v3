

export class SubnetStatus {
    public cidr?: string;
    public name?: string;
    public type?: string;
    public remark?: string;
    public networkId?: string;
    public state?: string;
    public message?: string;
    public constructor(cidr?: string, name?: string, state?: string) { 
        this['cidr'] = cidr;
        this['name'] = name;
        this['state'] = state;
    }
    public withCidr(cidr: string): SubnetStatus {
        this['cidr'] = cidr;
        return this;
    }
    public withName(name: string): SubnetStatus {
        this['name'] = name;
        return this;
    }
    public withType(type: string): SubnetStatus {
        this['type'] = type;
        return this;
    }
    public withRemark(remark: string): SubnetStatus {
        this['remark'] = remark;
        return this;
    }
    public withNetworkId(networkId: string): SubnetStatus {
        this['networkId'] = networkId;
        return this;
    }
    public withState(state: string): SubnetStatus {
        this['state'] = state;
        return this;
    }
    public withMessage(message: string): SubnetStatus {
        this['message'] = message;
        return this;
    }
}