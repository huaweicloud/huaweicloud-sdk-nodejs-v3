import { CoreRunRoutingConfiguration } from './CoreRunRoutingConfiguration';
import { CoreRunTagItem } from './CoreRunTagItem';


export class CreateCoreRuntimeEndpointRequestBody {
    public name?: string;
    private 'target_version_name'?: string;
    public description?: string;
    private 'routing_config'?: CoreRunRoutingConfiguration;
    public tags?: Array<CoreRunTagItem>;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withName(name: string): CreateCoreRuntimeEndpointRequestBody {
        this['name'] = name;
        return this;
    }
    public withTargetVersionName(targetVersionName: string): CreateCoreRuntimeEndpointRequestBody {
        this['target_version_name'] = targetVersionName;
        return this;
    }
    public set targetVersionName(targetVersionName: string  | undefined) {
        this['target_version_name'] = targetVersionName;
    }
    public get targetVersionName(): string | undefined {
        return this['target_version_name'];
    }
    public withDescription(description: string): CreateCoreRuntimeEndpointRequestBody {
        this['description'] = description;
        return this;
    }
    public withRoutingConfig(routingConfig: CoreRunRoutingConfiguration): CreateCoreRuntimeEndpointRequestBody {
        this['routing_config'] = routingConfig;
        return this;
    }
    public set routingConfig(routingConfig: CoreRunRoutingConfiguration  | undefined) {
        this['routing_config'] = routingConfig;
    }
    public get routingConfig(): CoreRunRoutingConfiguration | undefined {
        return this['routing_config'];
    }
    public withTags(tags: Array<CoreRunTagItem>): CreateCoreRuntimeEndpointRequestBody {
        this['tags'] = tags;
        return this;
    }
}