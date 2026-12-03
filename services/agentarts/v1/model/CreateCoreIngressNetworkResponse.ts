
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateCoreIngressNetworkResponse extends SdkResponse {
    public id?: string;
    public status?: CreateCoreIngressNetworkResponseStatusEnum | string;
    private 'subnet_id'?: string;
    private 'ip_address'?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    private 'default_private_zone_domain_name'?: string;
    public constructor() { 
        super();
    }
    public withId(id: string): CreateCoreIngressNetworkResponse {
        this['id'] = id;
        return this;
    }
    public withStatus(status: CreateCoreIngressNetworkResponseStatusEnum | string): CreateCoreIngressNetworkResponse {
        this['status'] = status;
        return this;
    }
    public withSubnetId(subnetId: string): CreateCoreIngressNetworkResponse {
        this['subnet_id'] = subnetId;
        return this;
    }
    public set subnetId(subnetId: string  | undefined) {
        this['subnet_id'] = subnetId;
    }
    public get subnetId(): string | undefined {
        return this['subnet_id'];
    }
    public withIpAddress(ipAddress: string): CreateCoreIngressNetworkResponse {
        this['ip_address'] = ipAddress;
        return this;
    }
    public set ipAddress(ipAddress: string  | undefined) {
        this['ip_address'] = ipAddress;
    }
    public get ipAddress(): string | undefined {
        return this['ip_address'];
    }
    public withCreatedAt(createdAt: Date): CreateCoreIngressNetworkResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CreateCoreIngressNetworkResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withDefaultPrivateZoneDomainName(defaultPrivateZoneDomainName: string): CreateCoreIngressNetworkResponse {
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
export enum CreateCoreIngressNetworkResponseStatusEnum {
    CREATING = 'CREATING',
    ACTIVE = 'ACTIVE',
    FAILED = 'FAILED'
}
