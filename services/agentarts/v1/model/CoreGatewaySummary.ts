import { CoreGatewayTag } from './CoreGatewayTag';


export class CoreGatewaySummary {
    private 'gateway_id'?: string;
    public name?: string;
    public status?: CoreGatewaySummaryStatusEnum | string;
    private 'protocol_type'?: CoreGatewaySummaryProtocolTypeEnum | string;
    private 'authorizer_type'?: CoreGatewaySummaryAuthorizerTypeEnum | string;
    private 'agency_name'?: string;
    private 'is_check_permission'?: boolean;
    private 'gateway_urn'?: string;
    public tags?: Array<CoreGatewayTag>;
    private 'policy_engine'?: boolean;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor(gatewayId?: string, name?: string, status?: string, protocolType?: string, authorizerType?: string, agencyName?: string, createdAt?: Date) { 
        this['gateway_id'] = gatewayId;
        this['name'] = name;
        this['status'] = status;
        this['protocol_type'] = protocolType;
        this['authorizer_type'] = authorizerType;
        this['agency_name'] = agencyName;
        this['created_at'] = createdAt;
    }
    public withGatewayId(gatewayId: string): CoreGatewaySummary {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withName(name: string): CoreGatewaySummary {
        this['name'] = name;
        return this;
    }
    public withStatus(status: CoreGatewaySummaryStatusEnum | string): CoreGatewaySummary {
        this['status'] = status;
        return this;
    }
    public withProtocolType(protocolType: CoreGatewaySummaryProtocolTypeEnum | string): CoreGatewaySummary {
        this['protocol_type'] = protocolType;
        return this;
    }
    public set protocolType(protocolType: CoreGatewaySummaryProtocolTypeEnum | string  | undefined) {
        this['protocol_type'] = protocolType;
    }
    public get protocolType(): CoreGatewaySummaryProtocolTypeEnum | string | undefined {
        return this['protocol_type'];
    }
    public withAuthorizerType(authorizerType: CoreGatewaySummaryAuthorizerTypeEnum | string): CoreGatewaySummary {
        this['authorizer_type'] = authorizerType;
        return this;
    }
    public set authorizerType(authorizerType: CoreGatewaySummaryAuthorizerTypeEnum | string  | undefined) {
        this['authorizer_type'] = authorizerType;
    }
    public get authorizerType(): CoreGatewaySummaryAuthorizerTypeEnum | string | undefined {
        return this['authorizer_type'];
    }
    public withAgencyName(agencyName: string): CoreGatewaySummary {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withIsCheckPermission(isCheckPermission: boolean): CoreGatewaySummary {
        this['is_check_permission'] = isCheckPermission;
        return this;
    }
    public set isCheckPermission(isCheckPermission: boolean  | undefined) {
        this['is_check_permission'] = isCheckPermission;
    }
    public get isCheckPermission(): boolean | undefined {
        return this['is_check_permission'];
    }
    public withGatewayUrn(gatewayUrn: string): CoreGatewaySummary {
        this['gateway_urn'] = gatewayUrn;
        return this;
    }
    public set gatewayUrn(gatewayUrn: string  | undefined) {
        this['gateway_urn'] = gatewayUrn;
    }
    public get gatewayUrn(): string | undefined {
        return this['gateway_urn'];
    }
    public withTags(tags: Array<CoreGatewayTag>): CoreGatewaySummary {
        this['tags'] = tags;
        return this;
    }
    public withPolicyEngine(policyEngine: boolean): CoreGatewaySummary {
        this['policy_engine'] = policyEngine;
        return this;
    }
    public set policyEngine(policyEngine: boolean  | undefined) {
        this['policy_engine'] = policyEngine;
    }
    public get policyEngine(): boolean | undefined {
        return this['policy_engine'];
    }
    public withCreatedAt(createdAt: Date): CoreGatewaySummary {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreGatewaySummary {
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
export enum CoreGatewaySummaryStatusEnum {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    CREATING = 'creating',
    DELETING = 'deleting',
    UPDATING = 'updating',
    FAILED = 'failed'
}
/**
    * @export
    * @enum {string}
    */
export enum CoreGatewaySummaryProtocolTypeEnum {
    MCP = 'mcp'
}
/**
    * @export
    * @enum {string}
    */
export enum CoreGatewaySummaryAuthorizerTypeEnum {
    CUSTOM_JWT = 'custom_jwt',
    IAM = 'iam',
    API_KEY = 'api_key'
}
