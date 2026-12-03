import { CoreAgentModelConfigResp } from './CoreAgentModelConfigResp';


export class CoreAgentItem {
    private 'agent_id'?: string;
    public name?: string;
    public description?: string;
    private 'environment_id'?: string;
    private 'agent_gateway_id'?: string;
    public model?: Array<CoreAgentModelConfigResp>;
    private 'latest_version'?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor(agentId?: string, name?: string, environmentId?: string, latestVersion?: string, createdAt?: Date, updatedAt?: Date) { 
        this['agent_id'] = agentId;
        this['name'] = name;
        this['environment_id'] = environmentId;
        this['latest_version'] = latestVersion;
        this['created_at'] = createdAt;
        this['updated_at'] = updatedAt;
    }
    public withAgentId(agentId: string): CoreAgentItem {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withName(name: string): CoreAgentItem {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CoreAgentItem {
        this['description'] = description;
        return this;
    }
    public withEnvironmentId(environmentId: string): CoreAgentItem {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
    public withAgentGatewayId(agentGatewayId: string): CoreAgentItem {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withModel(model: Array<CoreAgentModelConfigResp>): CoreAgentItem {
        this['model'] = model;
        return this;
    }
    public withLatestVersion(latestVersion: string): CoreAgentItem {
        this['latest_version'] = latestVersion;
        return this;
    }
    public set latestVersion(latestVersion: string  | undefined) {
        this['latest_version'] = latestVersion;
    }
    public get latestVersion(): string | undefined {
        return this['latest_version'];
    }
    public withCreatedAt(createdAt: Date): CoreAgentItem {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreAgentItem {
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