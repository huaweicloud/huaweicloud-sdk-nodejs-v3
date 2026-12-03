import { CoreAgentTagItem } from './CoreAgentTagItem';
import { CoreEnvironmentStorageConfig } from './CoreEnvironmentStorageConfig';


export class UpdateCoreEnvironmentRequestBody {
    public description?: string;
    private 'container_image_url'?: string;
    private 'storage_config'?: CoreEnvironmentStorageConfig;
    public tags?: Array<CoreAgentTagItem>;
    public constructor() { 
    }
    public withDescription(description: string): UpdateCoreEnvironmentRequestBody {
        this['description'] = description;
        return this;
    }
    public withContainerImageUrl(containerImageUrl: string): UpdateCoreEnvironmentRequestBody {
        this['container_image_url'] = containerImageUrl;
        return this;
    }
    public set containerImageUrl(containerImageUrl: string  | undefined) {
        this['container_image_url'] = containerImageUrl;
    }
    public get containerImageUrl(): string | undefined {
        return this['container_image_url'];
    }
    public withStorageConfig(storageConfig: CoreEnvironmentStorageConfig): UpdateCoreEnvironmentRequestBody {
        this['storage_config'] = storageConfig;
        return this;
    }
    public set storageConfig(storageConfig: CoreEnvironmentStorageConfig  | undefined) {
        this['storage_config'] = storageConfig;
    }
    public get storageConfig(): CoreEnvironmentStorageConfig | undefined {
        return this['storage_config'];
    }
    public withTags(tags: Array<CoreAgentTagItem>): UpdateCoreEnvironmentRequestBody {
        this['tags'] = tags;
        return this;
    }
}