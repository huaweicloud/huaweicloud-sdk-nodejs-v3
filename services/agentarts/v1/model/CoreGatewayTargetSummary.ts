

export class CoreGatewayTargetSummary {
    private 'target_id'?: string;
    private 'gateway_id'?: string;
    public name?: string;
    public status?: CoreGatewayTargetSummaryStatusEnum | string;
    private 'inactive_reason'?: string;
    private 'target_type'?: CoreGatewayTargetSummaryTargetTypeEnum | string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor(targetId?: string, gatewayId?: string, name?: string, status?: string, targetType?: string, createdAt?: Date, updatedAt?: Date) { 
        this['target_id'] = targetId;
        this['gateway_id'] = gatewayId;
        this['name'] = name;
        this['status'] = status;
        this['target_type'] = targetType;
        this['created_at'] = createdAt;
        this['updated_at'] = updatedAt;
    }
    public withTargetId(targetId: string): CoreGatewayTargetSummary {
        this['target_id'] = targetId;
        return this;
    }
    public set targetId(targetId: string  | undefined) {
        this['target_id'] = targetId;
    }
    public get targetId(): string | undefined {
        return this['target_id'];
    }
    public withGatewayId(gatewayId: string): CoreGatewayTargetSummary {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withName(name: string): CoreGatewayTargetSummary {
        this['name'] = name;
        return this;
    }
    public withStatus(status: CoreGatewayTargetSummaryStatusEnum | string): CoreGatewayTargetSummary {
        this['status'] = status;
        return this;
    }
    public withInactiveReason(inactiveReason: string): CoreGatewayTargetSummary {
        this['inactive_reason'] = inactiveReason;
        return this;
    }
    public set inactiveReason(inactiveReason: string  | undefined) {
        this['inactive_reason'] = inactiveReason;
    }
    public get inactiveReason(): string | undefined {
        return this['inactive_reason'];
    }
    public withTargetType(targetType: CoreGatewayTargetSummaryTargetTypeEnum | string): CoreGatewayTargetSummary {
        this['target_type'] = targetType;
        return this;
    }
    public set targetType(targetType: CoreGatewayTargetSummaryTargetTypeEnum | string  | undefined) {
        this['target_type'] = targetType;
    }
    public get targetType(): CoreGatewayTargetSummaryTargetTypeEnum | string | undefined {
        return this['target_type'];
    }
    public withCreatedAt(createdAt: Date): CoreGatewayTargetSummary {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreGatewayTargetSummary {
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
export enum CoreGatewayTargetSummaryStatusEnum {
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
export enum CoreGatewayTargetSummaryTargetTypeEnum {
    MCP_SERVER = 'mcp_server',
    OPENAPI = 'openapi',
    DEDICATED_GATEWAY_API = 'dedicated_gateway_api',
    CLOUD_SERVICE_OPEN_API = 'cloud_service_open_api',
    INFERENCE = 'inference'
}
