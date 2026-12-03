import { CoreIngressVpcConfig } from './CoreIngressVpcConfig';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateCoreIngressResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    public description?: string;
    public status?: UpdateCoreIngressResponseStatusEnum | string;
    private 'enable_public_network'?: boolean;
    public vpc?: CoreIngressVpcConfig;
    private 'public_domain_name'?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor() { 
        super();
    }
    public withId(id: string): UpdateCoreIngressResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): UpdateCoreIngressResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateCoreIngressResponse {
        this['description'] = description;
        return this;
    }
    public withStatus(status: UpdateCoreIngressResponseStatusEnum | string): UpdateCoreIngressResponse {
        this['status'] = status;
        return this;
    }
    public withEnablePublicNetwork(enablePublicNetwork: boolean): UpdateCoreIngressResponse {
        this['enable_public_network'] = enablePublicNetwork;
        return this;
    }
    public set enablePublicNetwork(enablePublicNetwork: boolean  | undefined) {
        this['enable_public_network'] = enablePublicNetwork;
    }
    public get enablePublicNetwork(): boolean | undefined {
        return this['enable_public_network'];
    }
    public withVpc(vpc: CoreIngressVpcConfig): UpdateCoreIngressResponse {
        this['vpc'] = vpc;
        return this;
    }
    public withPublicDomainName(publicDomainName: string): UpdateCoreIngressResponse {
        this['public_domain_name'] = publicDomainName;
        return this;
    }
    public set publicDomainName(publicDomainName: string  | undefined) {
        this['public_domain_name'] = publicDomainName;
    }
    public get publicDomainName(): string | undefined {
        return this['public_domain_name'];
    }
    public withCreatedAt(createdAt: Date): UpdateCoreIngressResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): UpdateCoreIngressResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpdateCoreIngressResponseStatusEnum {
    PENDING = 'PENDING',
    ACTIVE = 'ACTIVE',
    FAILED = 'FAILED',
    UPDATE_FAILED = 'UPDATE_FAILED',
    DELETE_FAILED = 'DELETE_FAILED'
}
