import { CoreAgentTagItem } from './CoreAgentTagItem';
import { CoreEnvironmentNetworkConfig } from './CoreEnvironmentNetworkConfig';
import { CoreEnvironmentStorageConfig } from './CoreEnvironmentStorageConfig';


export class CreateCoreEnvironmentRequestBody {
    public name?: string;
    public description?: string;
    private 'container_image_url'?: string;
    private 'network_config'?: CoreEnvironmentNetworkConfig;
    private 'storage_config'?: CoreEnvironmentStorageConfig;
    public tags?: Array<CoreAgentTagItem>;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withName(name: string): CreateCoreEnvironmentRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateCoreEnvironmentRequestBody {
        this['description'] = description;
        return this;
    }
    public withContainerImageUrl(containerImageUrl: string): CreateCoreEnvironmentRequestBody {
        this['container_image_url'] = containerImageUrl;
        return this;
    }
    public set containerImageUrl(containerImageUrl: string  | undefined) {
        this['container_image_url'] = containerImageUrl;
    }
    public get containerImageUrl(): string | undefined {
        return this['container_image_url'];
    }
    public withNetworkConfig(networkConfig: CoreEnvironmentNetworkConfig): CreateCoreEnvironmentRequestBody {
        this['network_config'] = networkConfig;
        return this;
    }
    public set networkConfig(networkConfig: CoreEnvironmentNetworkConfig  | undefined) {
        this['network_config'] = networkConfig;
    }
    public get networkConfig(): CoreEnvironmentNetworkConfig | undefined {
        return this['network_config'];
    }
    public withStorageConfig(storageConfig: CoreEnvironmentStorageConfig): CreateCoreEnvironmentRequestBody {
        this['storage_config'] = storageConfig;
        return this;
    }
    public set storageConfig(storageConfig: CoreEnvironmentStorageConfig  | undefined) {
        this['storage_config'] = storageConfig;
    }
    public get storageConfig(): CoreEnvironmentStorageConfig | undefined {
        return this['storage_config'];
    }
    public withTags(tags: Array<CoreAgentTagItem>): CreateCoreEnvironmentRequestBody {
        this['tags'] = tags;
        return this;
    }
}