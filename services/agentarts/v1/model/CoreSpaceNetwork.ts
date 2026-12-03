

export class CoreSpaceNetwork {
    private 'domain_name'?: string;
    public ip?: string;
    public constructor(domainName?: string, ip?: string) { 
        this['domain_name'] = domainName;
        this['ip'] = ip;
    }
    public withDomainName(domainName: string): CoreSpaceNetwork {
        this['domain_name'] = domainName;
        return this;
    }
    public set domainName(domainName: string  | undefined) {
        this['domain_name'] = domainName;
    }
    public get domainName(): string | undefined {
        return this['domain_name'];
    }
    public withIp(ip: string): CoreSpaceNetwork {
        this['ip'] = ip;
        return this;
    }
}