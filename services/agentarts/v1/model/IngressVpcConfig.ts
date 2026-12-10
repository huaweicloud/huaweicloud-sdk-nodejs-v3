

export class IngressVpcConfig {
    public status?: IngressVpcConfigStatusEnum | string;
    private 'subnet_id'?: string;
    private 'ip_address'?: string;
    private 'default_private_zone_domain_name'?: string;
    public constructor() { 
    }
    public withStatus(status: IngressVpcConfigStatusEnum | string): IngressVpcConfig {
        this['status'] = status;
        return this;
    }
    public withSubnetId(subnetId: string): IngressVpcConfig {
        this['subnet_id'] = subnetId;
        return this;
    }
    public set subnetId(subnetId: string  | undefined) {
        this['subnet_id'] = subnetId;
    }
    public get subnetId(): string | undefined {
        return this['subnet_id'];
    }
    public withIpAddress(ipAddress: string): IngressVpcConfig {
        this['ip_address'] = ipAddress;
        return this;
    }
    public set ipAddress(ipAddress: string  | undefined) {
        this['ip_address'] = ipAddress;
    }
    public get ipAddress(): string | undefined {
        return this['ip_address'];
    }
    public withDefaultPrivateZoneDomainName(defaultPrivateZoneDomainName: string): IngressVpcConfig {
        this['default_private_zone_domain_name'] = defaultPrivateZoneDomainName;
        return this;
    }
    public set defaultPrivateZoneDomainName(defaultPrivateZoneDomainName: string  | undefined) {
        this['default_private_zone_domain_name'] = defaultPrivateZoneDomainName;
    }
    public get defaultPrivateZoneDomainName(): string | undefined {
        return this['default_private_zone_domain_name'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum IngressVpcConfigStatusEnum {
    CREATING = 'CREATING',
    ACTIVE = 'ACTIVE',
    FAILED = 'FAILED'
}
