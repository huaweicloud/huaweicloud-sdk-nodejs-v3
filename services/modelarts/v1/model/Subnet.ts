

export class Subnet {
    public cidr?: string;
    public name?: string;
    public type?: string;
    public remark?: string;
    public constructor(cidr?: string, name?: string) { 
        this['cidr'] = cidr;
        this['name'] = name;
    }
    public withCidr(cidr: string): Subnet {
        this['cidr'] = cidr;
        return this;
    }
    public withName(name: string): Subnet {
        this['name'] = name;
        return this;
    }
    public withType(type: string): Subnet {
        this['type'] = type;
        return this;
    }
    public withRemark(remark: string): Subnet {
        this['remark'] = remark;
        return this;
    }
}