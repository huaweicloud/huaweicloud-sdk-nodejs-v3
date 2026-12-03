

export class CoreIngressNetworkItem {
    public id?: string;
    public status?: CoreIngressNetworkItemStatusEnum | string;
    private 'subnet_id'?: string;
    private 'ip_address'?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    private 'default_private_zone_domain_name'?: string;
    public constructor() { 
    }
    public withId(id: string): CoreIngressNetworkItem {
        this['id'] = id;
        return this;
    }
    public withStatus(status: CoreIngressNetworkItemStatusEnum | string): CoreIngressNetworkItem {
        this['status'] = status;
        return this;
    }
    public withSubnetId(subnetId: string): CoreIngressNetworkItem {
        this['subnet_id'] = subnetId;
        return this;
    }
    public set subnetId(subnetId: string  | undefined) {
        this['subnet_id'] = subnetId;
    }
    public get subnetId(): string | undefined {
        return this['subnet_id'];
    }
    public withIpAddress(ipAddress: string): CoreIngressNetworkItem {
        this['ip_address'] = ipAddress;
        return this;
    }
    public set ipAddress(ipAddress: string  | undefined) {
        this['ip_address'] = ipAddress;
    }
    public get ipAddress(): string | undefined {
        return this['ip_address'];
    }
    public withCreatedAt(createdAt: Date): CoreIngressNetworkItem {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreIngressNetworkItem {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withDefaultPrivateZoneDomainName(defaultPrivateZoneDomainName: string): CoreIngressNetworkItem {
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
export enum CoreIngressNetworkItemStatusEnum {
    CREATING = 'CREATING',
    ACTIVE = 'ACTIVE',
    FAILED = 'FAILED'
}
