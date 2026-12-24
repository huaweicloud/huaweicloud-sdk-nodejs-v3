import { CoreAgentProjectAgentItem } from './CoreAgentProjectAgentItem';
import { CoreAgentProjectModelConfig } from './CoreAgentProjectModelConfig';
import { CoreRunTagItemResp } from './CoreRunTagItemResp';


export class CoreAgentProjectBoundAgentItem {
    private 'agent_id'?: string;
    public name?: string;
    private 'environment_id'?: string;
    private 'agent_gateway_id'?: string;
    public description?: string;
    public harness?: string;
    public model?: Array<CoreAgentProjectModelConfig>;
    private 'latest_version'?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public tags?: Array<CoreRunTagItemResp>;
    private 'is_coordinator'?: boolean;
    public constructor(agentId?: string, name?: string, isCoordinator?: boolean) { 
        this['agent_id'] = agentId;
        this['name'] = name;
        this['is_coordinator'] = isCoordinator;
    }
    public withAgentId(agentId: string): CoreAgentProjectBoundAgentItem {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withName(name: string): CoreAgentProjectBoundAgentItem {
        this['name'] = name;
        return this;
    }
    public withEnvironmentId(environmentId: string): CoreAgentProjectBoundAgentItem {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
    public withAgentGatewayId(agentGatewayId: string): CoreAgentProjectBoundAgentItem {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withDescription(description: string): CoreAgentProjectBoundAgentItem {
        this['description'] = description;
        return this;
    }
    public withHarness(harness: string): CoreAgentProjectBoundAgentItem {
        this['harness'] = harness;
        return this;
    }
    public withModel(model: Array<CoreAgentProjectModelConfig>): CoreAgentProjectBoundAgentItem {
        this['model'] = model;
        return this;
    }
    public withLatestVersion(latestVersion: string): CoreAgentProjectBoundAgentItem {
        this['latest_version'] = latestVersion;
        return this;
    }
    public set latestVersion(latestVersion: string  | undefined) {
        this['latest_version'] = latestVersion;
    }
    public get latestVersion(): string | undefined {
        return this['latest_version'];
    }
    public withCreatedAt(createdAt: Date): CoreAgentProjectBoundAgentItem {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreAgentProjectBoundAgentItem {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withTags(tags: Array<CoreRunTagItemResp>): CoreAgentProjectBoundAgentItem {
        this['tags'] = tags;
        return this;
    }
    public withIsCoordinator(isCoordinator: boolean): CoreAgentProjectBoundAgentItem {
        this['is_coordinator'] = isCoordinator;
        return this;
    }
    public set isCoordinator(isCoordinator: boolean  | undefined) {
        this['is_coordinator'] = isCoordinator;
    }
    public get isCoordinator(): boolean | undefined {
        return this['is_coordinator'];
    }
}