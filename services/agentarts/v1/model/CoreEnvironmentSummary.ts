import { CoreEnvironmentAgentBinding } from './CoreEnvironmentAgentBinding';
import { CoreEnvironmentNetworkConfig } from './CoreEnvironmentNetworkConfig';


export class CoreEnvironmentSummary {
    private 'environment_id'?: string;
    public name?: string;
    public description?: string;
    private 'network_config'?: CoreEnvironmentNetworkConfig;
    private 'associated_agents'?: Array<CoreEnvironmentAgentBinding>;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor(environmentId?: string, name?: string, createdAt?: Date, updatedAt?: Date) { 
        this['environment_id'] = environmentId;
        this['name'] = name;
        this['created_at'] = createdAt;
        this['updated_at'] = updatedAt;
    }
    public withEnvironmentId(environmentId: string): CoreEnvironmentSummary {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
    public withName(name: string): CoreEnvironmentSummary {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CoreEnvironmentSummary {
        this['description'] = description;
        return this;
    }
    public withNetworkConfig(networkConfig: CoreEnvironmentNetworkConfig): CoreEnvironmentSummary {
        this['network_config'] = networkConfig;
        return this;
    }
    public set networkConfig(networkConfig: CoreEnvironmentNetworkConfig  | undefined) {
        this['network_config'] = networkConfig;
    }
    public get networkConfig(): CoreEnvironmentNetworkConfig | undefined {
        return this['network_config'];
    }
    public withAssociatedAgents(associatedAgents: Array<CoreEnvironmentAgentBinding>): CoreEnvironmentSummary {
        this['associated_agents'] = associatedAgents;
        return this;
    }
    public set associatedAgents(associatedAgents: Array<CoreEnvironmentAgentBinding>  | undefined) {
        this['associated_agents'] = associatedAgents;
    }
    public get associatedAgents(): Array<CoreEnvironmentAgentBinding> | undefined {
        return this['associated_agents'];
    }
    public withCreatedAt(createdAt: Date): CoreEnvironmentSummary {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreEnvironmentSummary {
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