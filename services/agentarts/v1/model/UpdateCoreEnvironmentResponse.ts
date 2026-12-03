import { CoreAgentTagItem } from './CoreAgentTagItem';
import { CoreEnvironmentAgentBinding } from './CoreEnvironmentAgentBinding';
import { CoreEnvironmentNetworkConfig } from './CoreEnvironmentNetworkConfig';
import { CoreEnvironmentStorageConfig } from './CoreEnvironmentStorageConfig';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateCoreEnvironmentResponse extends SdkResponse {
    private 'environment_id'?: string;
    public name?: string;
    public description?: string;
    private 'container_image_url'?: string;
    private 'network_config'?: CoreEnvironmentNetworkConfig;
    private 'storage_config'?: CoreEnvironmentStorageConfig;
    private 'associated_agents'?: Array<CoreEnvironmentAgentBinding>;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public tags?: Array<CoreAgentTagItem>;
    public constructor() { 
        super();
    }
    public withEnvironmentId(environmentId: string): UpdateCoreEnvironmentResponse {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
    public withName(name: string): UpdateCoreEnvironmentResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateCoreEnvironmentResponse {
        this['description'] = description;
        return this;
    }
    public withContainerImageUrl(containerImageUrl: string): UpdateCoreEnvironmentResponse {
        this['container_image_url'] = containerImageUrl;
        return this;
    }
    public set containerImageUrl(containerImageUrl: string  | undefined) {
        this['container_image_url'] = containerImageUrl;
    }
    public get containerImageUrl(): string | undefined {
        return this['container_image_url'];
    }
    public withNetworkConfig(networkConfig: CoreEnvironmentNetworkConfig): UpdateCoreEnvironmentResponse {
        this['network_config'] = networkConfig;
        return this;
    }
    public set networkConfig(networkConfig: CoreEnvironmentNetworkConfig  | undefined) {
        this['network_config'] = networkConfig;
    }
    public get networkConfig(): CoreEnvironmentNetworkConfig | undefined {
        return this['network_config'];
    }
    public withStorageConfig(storageConfig: CoreEnvironmentStorageConfig): UpdateCoreEnvironmentResponse {
        this['storage_config'] = storageConfig;
        return this;
    }
    public set storageConfig(storageConfig: CoreEnvironmentStorageConfig  | undefined) {
        this['storage_config'] = storageConfig;
    }
    public get storageConfig(): CoreEnvironmentStorageConfig | undefined {
        return this['storage_config'];
    }
    public withAssociatedAgents(associatedAgents: Array<CoreEnvironmentAgentBinding>): UpdateCoreEnvironmentResponse {
        this['associated_agents'] = associatedAgents;
        return this;
    }
    public set associatedAgents(associatedAgents: Array<CoreEnvironmentAgentBinding>  | undefined) {
        this['associated_agents'] = associatedAgents;
    }
    public get associatedAgents(): Array<CoreEnvironmentAgentBinding> | undefined {
        return this['associated_agents'];
    }
    public withCreatedAt(createdAt: Date): UpdateCoreEnvironmentResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): UpdateCoreEnvironmentResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withTags(tags: Array<CoreAgentTagItem>): UpdateCoreEnvironmentResponse {
        this['tags'] = tags;
        return this;
    }
}