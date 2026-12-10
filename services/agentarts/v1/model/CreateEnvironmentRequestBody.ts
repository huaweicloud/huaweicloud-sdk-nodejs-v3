import { CoreAgentTagItem } from './CoreAgentTagItem';
import { EnvironmentNetworkConfig } from './EnvironmentNetworkConfig';
import { EnvironmentStorageConfig } from './EnvironmentStorageConfig';


export class CreateEnvironmentRequestBody {
    public name?: string;
    public description?: string;
    private 'container_image_url'?: string;
    private 'network_config'?: EnvironmentNetworkConfig;
    private 'storage_config'?: EnvironmentStorageConfig;
    public tags?: Array<CoreAgentTagItem>;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withName(name: string): CreateEnvironmentRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateEnvironmentRequestBody {
        this['description'] = description;
        return this;
    }
    public withContainerImageUrl(containerImageUrl: string): CreateEnvironmentRequestBody {
        this['container_image_url'] = containerImageUrl;
        return this;
    }
    public set containerImageUrl(containerImageUrl: string  | undefined) {
        this['container_image_url'] = containerImageUrl;
    }
    public get containerImageUrl(): string | undefined {
        return this['container_image_url'];
    }
    public withNetworkConfig(networkConfig: EnvironmentNetworkConfig): CreateEnvironmentRequestBody {
        this['network_config'] = networkConfig;
        return this;
    }
    public set networkConfig(networkConfig: EnvironmentNetworkConfig  | undefined) {
        this['network_config'] = networkConfig;
    }
    public get networkConfig(): EnvironmentNetworkConfig | undefined {
        return this['network_config'];
    }
    public withStorageConfig(storageConfig: EnvironmentStorageConfig): CreateEnvironmentRequestBody {
        this['storage_config'] = storageConfig;
        return this;
    }
    public set storageConfig(storageConfig: EnvironmentStorageConfig  | undefined) {
        this['storage_config'] = storageConfig;
    }
    public get storageConfig(): EnvironmentStorageConfig | undefined {
        return this['storage_config'];
    }
    public withTags(tags: Array<CoreAgentTagItem>): CreateEnvironmentRequestBody {
        this['tags'] = tags;
        return this;
    }
}