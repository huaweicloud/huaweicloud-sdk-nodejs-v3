import { CoreAgentTagItem } from './CoreAgentTagItem';
import { EnvironmentAgentBinding } from './EnvironmentAgentBinding';
import { EnvironmentNetworkConfig } from './EnvironmentNetworkConfig';


export class EnvironmentSummary {
    private 'environment_id'?: string;
    public name?: string;
    public description?: string;
    private 'network_config'?: EnvironmentNetworkConfig;
    private 'associated_agents'?: Array<EnvironmentAgentBinding>;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public tags?: Array<CoreAgentTagItem>;
    public constructor(environmentId?: string, name?: string, createdAt?: Date, updatedAt?: Date) { 
        this['environment_id'] = environmentId;
        this['name'] = name;
        this['created_at'] = createdAt;
        this['updated_at'] = updatedAt;
    }
    public withEnvironmentId(environmentId: string): EnvironmentSummary {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
    public withName(name: string): EnvironmentSummary {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): EnvironmentSummary {
        this['description'] = description;
        return this;
    }
    public withNetworkConfig(networkConfig: EnvironmentNetworkConfig): EnvironmentSummary {
        this['network_config'] = networkConfig;
        return this;
    }
    public set networkConfig(networkConfig: EnvironmentNetworkConfig  | undefined) {
        this['network_config'] = networkConfig;
    }
    public get networkConfig(): EnvironmentNetworkConfig | undefined {
        return this['network_config'];
    }
    public withAssociatedAgents(associatedAgents: Array<EnvironmentAgentBinding>): EnvironmentSummary {
        this['associated_agents'] = associatedAgents;
        return this;
    }
    public set associatedAgents(associatedAgents: Array<EnvironmentAgentBinding>  | undefined) {
        this['associated_agents'] = associatedAgents;
    }
    public get associatedAgents(): Array<EnvironmentAgentBinding> | undefined {
        return this['associated_agents'];
    }
    public withCreatedAt(createdAt: Date): EnvironmentSummary {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): EnvironmentSummary {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withTags(tags: Array<CoreAgentTagItem>): EnvironmentSummary {
        this['tags'] = tags;
        return this;
    }
}