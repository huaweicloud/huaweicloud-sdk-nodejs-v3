import { ResourceDimension } from './ResourceDimension';
import { ResourceLevelResp } from './ResourceLevelResp';


export class GetResourceGroupResources {
    public status?: GetResourceGroupResourcesStatusEnum | string;
    private 'event_status'?: GetResourceGroupResourcesEventStatusEnum | string;
    public dimensions?: Array<ResourceDimension>;
    private 'extend_relation_id'?: string;
    public tags?: string;
    private 'resource_name'?: string;
    private 'product_name'?: string;
    private 'resource_level'?: ResourceLevelResp;
    private 'enterprise_project_id'?: string;
    public constructor(status?: string, dimensions?: Array<ResourceDimension>) { 
        this['status'] = status;
        this['dimensions'] = dimensions;
    }
    public withStatus(status: GetResourceGroupResourcesStatusEnum | string): GetResourceGroupResources {
        this['status'] = status;
        return this;
    }
    public withEventStatus(eventStatus: GetResourceGroupResourcesEventStatusEnum | string): GetResourceGroupResources {
        this['event_status'] = eventStatus;
        return this;
    }
    public set eventStatus(eventStatus: GetResourceGroupResourcesEventStatusEnum | string  | undefined) {
        this['event_status'] = eventStatus;
    }
    public get eventStatus(): GetResourceGroupResourcesEventStatusEnum | string | undefined {
        return this['event_status'];
    }
    public withDimensions(dimensions: Array<ResourceDimension>): GetResourceGroupResources {
        this['dimensions'] = dimensions;
        return this;
    }
    public withExtendRelationId(extendRelationId: string): GetResourceGroupResources {
        this['extend_relation_id'] = extendRelationId;
        return this;
    }
    public set extendRelationId(extendRelationId: string  | undefined) {
        this['extend_relation_id'] = extendRelationId;
    }
    public get extendRelationId(): string | undefined {
        return this['extend_relation_id'];
    }
    public withTags(tags: string): GetResourceGroupResources {
        this['tags'] = tags;
        return this;
    }
    public withResourceName(resourceName: string): GetResourceGroupResources {
        this['resource_name'] = resourceName;
        return this;
    }
    public set resourceName(resourceName: string  | undefined) {
        this['resource_name'] = resourceName;
    }
    public get resourceName(): string | undefined {
        return this['resource_name'];
    }
    public withProductName(productName: string): GetResourceGroupResources {
        this['product_name'] = productName;
        return this;
    }
    public set productName(productName: string  | undefined) {
        this['product_name'] = productName;
    }
    public get productName(): string | undefined {
        return this['product_name'];
    }
    public withResourceLevel(resourceLevel: ResourceLevelResp): GetResourceGroupResources {
        this['resource_level'] = resourceLevel;
        return this;
    }
    public set resourceLevel(resourceLevel: ResourceLevelResp  | undefined) {
        this['resource_level'] = resourceLevel;
    }
    public get resourceLevel(): ResourceLevelResp | undefined {
        return this['resource_level'];
    }
    public withEnterpriseProjectId(enterpriseProjectId: string): GetResourceGroupResources {
        this['enterprise_project_id'] = enterpriseProjectId;
        return this;
    }
    public set enterpriseProjectId(enterpriseProjectId: string  | undefined) {
        this['enterprise_project_id'] = enterpriseProjectId;
    }
    public get enterpriseProjectId(): string | undefined {
        return this['enterprise_project_id'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum GetResourceGroupResourcesStatusEnum {
    HEALTH = 'health',
    UNHEALTHY = 'unhealthy',
    NO_ALARM_RULE = 'no_alarm_rule'
}
/**
    * @export
    * @enum {string}
    */
export enum GetResourceGroupResourcesEventStatusEnum {
    HEALTH = 'health',
    UNHEALTHY = 'unhealthy',
    NO_ALARM_RULE = 'no_alarm_rule'
}
