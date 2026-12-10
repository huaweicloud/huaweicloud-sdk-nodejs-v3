import { CoreAgentTagItem } from './CoreAgentTagItem';
import { EnvironmentStorageConfig } from './EnvironmentStorageConfig';


export class UpdateEnvironmentRequestBody {
    public description?: string;
    private 'container_image_url'?: string;
    private 'storage_config'?: EnvironmentStorageConfig;
    public tags?: Array<CoreAgentTagItem>;
    public constructor() { 
    }
    public withDescription(description: string): UpdateEnvironmentRequestBody {
        this['description'] = description;
        return this;
    }
    public withContainerImageUrl(containerImageUrl: string): UpdateEnvironmentRequestBody {
        this['container_image_url'] = containerImageUrl;
        return this;
    }
    public set containerImageUrl(containerImageUrl: string  | undefined) {
        this['container_image_url'] = containerImageUrl;
    }
    public get containerImageUrl(): string | undefined {
        return this['container_image_url'];
    }
    public withStorageConfig(storageConfig: EnvironmentStorageConfig): UpdateEnvironmentRequestBody {
        this['storage_config'] = storageConfig;
        return this;
    }
    public set storageConfig(storageConfig: EnvironmentStorageConfig  | undefined) {
        this['storage_config'] = storageConfig;
    }
    public get storageConfig(): EnvironmentStorageConfig | undefined {
        return this['storage_config'];
    }
    public withTags(tags: Array<CoreAgentTagItem>): UpdateEnvironmentRequestBody {
        this['tags'] = tags;
        return this;
    }
}