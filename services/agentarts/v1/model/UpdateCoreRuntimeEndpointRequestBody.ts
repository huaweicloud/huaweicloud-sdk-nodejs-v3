import { CoreRunRoutingConfiguration } from './CoreRunRoutingConfiguration';
import { CoreRunTagItem } from './CoreRunTagItem';


export class UpdateCoreRuntimeEndpointRequestBody {
    public description?: string;
    private 'target_version_name'?: string;
    private 'routing_config'?: CoreRunRoutingConfiguration;
    public tags?: Array<CoreRunTagItem>;
    public constructor() { 
    }
    public withDescription(description: string): UpdateCoreRuntimeEndpointRequestBody {
        this['description'] = description;
        return this;
    }
    public withTargetVersionName(targetVersionName: string): UpdateCoreRuntimeEndpointRequestBody {
        this['target_version_name'] = targetVersionName;
        return this;
    }
    public set targetVersionName(targetVersionName: string  | undefined) {
        this['target_version_name'] = targetVersionName;
    }
    public get targetVersionName(): string | undefined {
        return this['target_version_name'];
    }
    public withRoutingConfig(routingConfig: CoreRunRoutingConfiguration): UpdateCoreRuntimeEndpointRequestBody {
        this['routing_config'] = routingConfig;
        return this;
    }
    public set routingConfig(routingConfig: CoreRunRoutingConfiguration  | undefined) {
        this['routing_config'] = routingConfig;
    }
    public get routingConfig(): CoreRunRoutingConfiguration | undefined {
        return this['routing_config'];
    }
    public withTags(tags: Array<CoreRunTagItem>): UpdateCoreRuntimeEndpointRequestBody {
        this['tags'] = tags;
        return this;
    }
}