import { CoreGatewayCredentialProviderConfiguration } from './CoreGatewayCredentialProviderConfiguration';
import { CoreGatewayTargetConfiguration } from './CoreGatewayTargetConfiguration';


export class CoreGatewayTarget {
    private 'target_id'?: string;
    private 'gateway_id'?: string;
    public name?: string;
    public description?: string;
    public status?: CoreGatewayTargetStatusEnum | string;
    private 'inactive_reason'?: string;
    private 'target_type'?: CoreGatewayTargetTargetTypeEnum | string;
    private 'target_configuration'?: CoreGatewayTargetConfiguration;
    private 'credential_provider_configuration'?: CoreGatewayCredentialProviderConfiguration;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor(targetId?: string, gatewayId?: string, name?: string, status?: string, targetType?: string, targetConfiguration?: CoreGatewayTargetConfiguration, createdAt?: Date, updatedAt?: Date) { 
        this['target_id'] = targetId;
        this['gateway_id'] = gatewayId;
        this['name'] = name;
        this['status'] = status;
        this['target_type'] = targetType;
        this['target_configuration'] = targetConfiguration;
        this['created_at'] = createdAt;
        this['updated_at'] = updatedAt;
    }
    public withTargetId(targetId: string): CoreGatewayTarget {
        this['target_id'] = targetId;
        return this;
    }
    public set targetId(targetId: string  | undefined) {
        this['target_id'] = targetId;
    }
    public get targetId(): string | undefined {
        return this['target_id'];
    }
    public withGatewayId(gatewayId: string): CoreGatewayTarget {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withName(name: string): CoreGatewayTarget {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CoreGatewayTarget {
        this['description'] = description;
        return this;
    }
    public withStatus(status: CoreGatewayTargetStatusEnum | string): CoreGatewayTarget {
        this['status'] = status;
        return this;
    }
    public withInactiveReason(inactiveReason: string): CoreGatewayTarget {
        this['inactive_reason'] = inactiveReason;
        return this;
    }
    public set inactiveReason(inactiveReason: string  | undefined) {
        this['inactive_reason'] = inactiveReason;
    }
    public get inactiveReason(): string | undefined {
        return this['inactive_reason'];
    }
    public withTargetType(targetType: CoreGatewayTargetTargetTypeEnum | string): CoreGatewayTarget {
        this['target_type'] = targetType;
        return this;
    }
    public set targetType(targetType: CoreGatewayTargetTargetTypeEnum | string  | undefined) {
        this['target_type'] = targetType;
    }
    public get targetType(): CoreGatewayTargetTargetTypeEnum | string | undefined {
        return this['target_type'];
    }
    public withTargetConfiguration(targetConfiguration: CoreGatewayTargetConfiguration): CoreGatewayTarget {
        this['target_configuration'] = targetConfiguration;
        return this;
    }
    public set targetConfiguration(targetConfiguration: CoreGatewayTargetConfiguration  | undefined) {
        this['target_configuration'] = targetConfiguration;
    }
    public get targetConfiguration(): CoreGatewayTargetConfiguration | undefined {
        return this['target_configuration'];
    }
    public withCredentialProviderConfiguration(credentialProviderConfiguration: CoreGatewayCredentialProviderConfiguration): CoreGatewayTarget {
        this['credential_provider_configuration'] = credentialProviderConfiguration;
        return this;
    }
    public set credentialProviderConfiguration(credentialProviderConfiguration: CoreGatewayCredentialProviderConfiguration  | undefined) {
        this['credential_provider_configuration'] = credentialProviderConfiguration;
    }
    public get credentialProviderConfiguration(): CoreGatewayCredentialProviderConfiguration | undefined {
        return this['credential_provider_configuration'];
    }
    public withCreatedAt(createdAt: Date): CoreGatewayTarget {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreGatewayTarget {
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
export enum CoreGatewayTargetStatusEnum {
    CREATING = 'creating',
    UPDATING = 'updating',
    READY = 'ready',
    FAILED = 'failed',
    DELETING = 'deleting',
    SYNCHRONIZE_PENDING = 'synchronize_pending',
    SYNCHRONIZING = 'synchronizing',
    ACTIVE = 'active',
    INACTIVE = 'inactive'
}
/**
    * @export
    * @enum {string}
    */
export enum CoreGatewayTargetTargetTypeEnum {
    MCP_SERVER = 'mcp_server',
    OPENAPI = 'openapi',
    DEDICATED_GATEWAY_API = 'dedicated_gateway_api',
    CLOUD_SERVICE_OPEN_API = 'cloud_service_open_api',
    INFERENCE = 'inference'
}
