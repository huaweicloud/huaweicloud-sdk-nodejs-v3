import { CoreRunRoutingConfigurationResp } from './CoreRunRoutingConfigurationResp';
import { CoreRunTagItemResp } from './CoreRunTagItemResp';


export class CoreRunRuntimeEndpoint {
    private 'runtime_id'?: string;
    public id?: string;
    public name?: string;
    public description?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    private 'target_version_name'?: string;
    private 'routing_config'?: CoreRunRoutingConfigurationResp;
    public tags?: Array<CoreRunTagItemResp>;
    public constructor() { 
    }
    public withRuntimeId(runtimeId: string): CoreRunRuntimeEndpoint {
        this['runtime_id'] = runtimeId;
        return this;
    }
    public set runtimeId(runtimeId: string  | undefined) {
        this['runtime_id'] = runtimeId;
    }
    public get runtimeId(): string | undefined {
        return this['runtime_id'];
    }
    public withId(id: string): CoreRunRuntimeEndpoint {
        this['id'] = id;
        return this;
    }
    public withName(name: string): CoreRunRuntimeEndpoint {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CoreRunRuntimeEndpoint {
        this['description'] = description;
        return this;
    }
    public withCreatedAt(createdAt: Date): CoreRunRuntimeEndpoint {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreRunRuntimeEndpoint {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withTargetVersionName(targetVersionName: string): CoreRunRuntimeEndpoint {
        this['target_version_name'] = targetVersionName;
        return this;
    }
    public set targetVersionName(targetVersionName: string  | undefined) {
        this['target_version_name'] = targetVersionName;
    }
    public get targetVersionName(): string | undefined {
        return this['target_version_name'];
    }
    public withRoutingConfig(routingConfig: CoreRunRoutingConfigurationResp): CoreRunRuntimeEndpoint {
        this['routing_config'] = routingConfig;
        return this;
    }
    public set routingConfig(routingConfig: CoreRunRoutingConfigurationResp  | undefined) {
        this['routing_config'] = routingConfig;
    }
    public get routingConfig(): CoreRunRoutingConfigurationResp | undefined {
        return this['routing_config'];
    }
    public withTags(tags: Array<CoreRunTagItemResp>): CoreRunRuntimeEndpoint {
        this['tags'] = tags;
        return this;
    }
}