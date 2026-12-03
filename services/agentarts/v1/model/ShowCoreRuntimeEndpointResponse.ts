import { CoreRunRoutingConfigurationResp } from './CoreRunRoutingConfigurationResp';
import { CoreRunRuntimeEndpoint } from './CoreRunRuntimeEndpoint';
import { CoreRunTagItemResp } from './CoreRunTagItemResp';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCoreRuntimeEndpointResponse extends SdkResponse {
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
        super();
    }
    public withRuntimeId(runtimeId: string): ShowCoreRuntimeEndpointResponse {
        this['runtime_id'] = runtimeId;
        return this;
    }
    public set runtimeId(runtimeId: string  | undefined) {
        this['runtime_id'] = runtimeId;
    }
    public get runtimeId(): string | undefined {
        return this['runtime_id'];
    }
    public withId(id: string): ShowCoreRuntimeEndpointResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): ShowCoreRuntimeEndpointResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): ShowCoreRuntimeEndpointResponse {
        this['description'] = description;
        return this;
    }
    public withCreatedAt(createdAt: Date): ShowCoreRuntimeEndpointResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): ShowCoreRuntimeEndpointResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withTargetVersionName(targetVersionName: string): ShowCoreRuntimeEndpointResponse {
        this['target_version_name'] = targetVersionName;
        return this;
    }
    public set targetVersionName(targetVersionName: string  | undefined) {
        this['target_version_name'] = targetVersionName;
    }
    public get targetVersionName(): string | undefined {
        return this['target_version_name'];
    }
    public withRoutingConfig(routingConfig: CoreRunRoutingConfigurationResp): ShowCoreRuntimeEndpointResponse {
        this['routing_config'] = routingConfig;
        return this;
    }
    public set routingConfig(routingConfig: CoreRunRoutingConfigurationResp  | undefined) {
        this['routing_config'] = routingConfig;
    }
    public get routingConfig(): CoreRunRoutingConfigurationResp | undefined {
        return this['routing_config'];
    }
    public withTags(tags: Array<CoreRunTagItemResp>): ShowCoreRuntimeEndpointResponse {
        this['tags'] = tags;
        return this;
    }
}