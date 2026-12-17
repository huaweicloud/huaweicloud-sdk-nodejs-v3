import { MetaData } from './MetaData';
import { ResourceGroup } from './ResourceGroup';
import { ResourceGroupTagRelationResp } from './ResourceGroupTagRelationResp';
import { StatusSchemaResp } from './StatusSchemaResp';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowResourceGroupResponse extends SdkResponse {
    private 'group_name'?: string;
    private 'group_id'?: string;
    public type?: string;
    public resources?: Array<ResourceGroup>;
    public status?: StatusSchemaResp;
    private 'create_time'?: number;
    private 'meta_data'?: MetaData;
    private 'enterprise_project_id'?: string;
    private 'relation_ids'?: Array<string>;
    public tags?: Array<ResourceGroupTagRelationResp>;
    public providers?: string;
    private 'resource_level'?: string;
    private 'product_names'?: string;
    private 'product_resources'?: string;
    private 'comb_relation'?: object;
    private 'notification_enabled'?: boolean;
    private 'notification_manner'?: string;
    public constructor() { 
        super();
    }
    public withGroupName(groupName: string): ShowResourceGroupResponse {
        this['group_name'] = groupName;
        return this;
    }
    public set groupName(groupName: string  | undefined) {
        this['group_name'] = groupName;
    }
    public get groupName(): string | undefined {
        return this['group_name'];
    }
    public withGroupId(groupId: string): ShowResourceGroupResponse {
        this['group_id'] = groupId;
        return this;
    }
    public set groupId(groupId: string  | undefined) {
        this['group_id'] = groupId;
    }
    public get groupId(): string | undefined {
        return this['group_id'];
    }
    public withType(type: string): ShowResourceGroupResponse {
        this['type'] = type;
        return this;
    }
    public withResources(resources: Array<ResourceGroup>): ShowResourceGroupResponse {
        this['resources'] = resources;
        return this;
    }
    public withStatus(status: StatusSchemaResp): ShowResourceGroupResponse {
        this['status'] = status;
        return this;
    }
    public withCreateTime(createTime: number): ShowResourceGroupResponse {
        this['create_time'] = createTime;
        return this;
    }
    public set createTime(createTime: number  | undefined) {
        this['create_time'] = createTime;
    }
    public get createTime(): number | undefined {
        return this['create_time'];
    }
    public withMetaData(metaData: MetaData): ShowResourceGroupResponse {
        this['meta_data'] = metaData;
        return this;
    }
    public set metaData(metaData: MetaData  | undefined) {
        this['meta_data'] = metaData;
    }
    public get metaData(): MetaData | undefined {
        return this['meta_data'];
    }
    public withEnterpriseProjectId(enterpriseProjectId: string): ShowResourceGroupResponse {
        this['enterprise_project_id'] = enterpriseProjectId;
        return this;
    }
    public set enterpriseProjectId(enterpriseProjectId: string  | undefined) {
        this['enterprise_project_id'] = enterpriseProjectId;
    }
    public get enterpriseProjectId(): string | undefined {
        return this['enterprise_project_id'];
    }
    public withRelationIds(relationIds: Array<string>): ShowResourceGroupResponse {
        this['relation_ids'] = relationIds;
        return this;
    }
    public set relationIds(relationIds: Array<string>  | undefined) {
        this['relation_ids'] = relationIds;
    }
    public get relationIds(): Array<string> | undefined {
        return this['relation_ids'];
    }
    public withTags(tags: Array<ResourceGroupTagRelationResp>): ShowResourceGroupResponse {
        this['tags'] = tags;
        return this;
    }
    public withProviders(providers: string): ShowResourceGroupResponse {
        this['providers'] = providers;
        return this;
    }
    public withResourceLevel(resourceLevel: string): ShowResourceGroupResponse {
        this['resource_level'] = resourceLevel;
        return this;
    }
    public set resourceLevel(resourceLevel: string  | undefined) {
        this['resource_level'] = resourceLevel;
    }
    public get resourceLevel(): string | undefined {
        return this['resource_level'];
    }
    public withProductNames(productNames: string): ShowResourceGroupResponse {
        this['product_names'] = productNames;
        return this;
    }
    public set productNames(productNames: string  | undefined) {
        this['product_names'] = productNames;
    }
    public get productNames(): string | undefined {
        return this['product_names'];
    }
    public withProductResources(productResources: string): ShowResourceGroupResponse {
        this['product_resources'] = productResources;
        return this;
    }
    public set productResources(productResources: string  | undefined) {
        this['product_resources'] = productResources;
    }
    public get productResources(): string | undefined {
        return this['product_resources'];
    }
    public withCombRelation(combRelation: object): ShowResourceGroupResponse {
        this['comb_relation'] = combRelation;
        return this;
    }
    public set combRelation(combRelation: object  | undefined) {
        this['comb_relation'] = combRelation;
    }
    public get combRelation(): object | undefined {
        return this['comb_relation'];
    }
    public withNotificationEnabled(notificationEnabled: boolean): ShowResourceGroupResponse {
        this['notification_enabled'] = notificationEnabled;
        return this;
    }
    public set notificationEnabled(notificationEnabled: boolean  | undefined) {
        this['notification_enabled'] = notificationEnabled;
    }
    public get notificationEnabled(): boolean | undefined {
        return this['notification_enabled'];
    }
    public withNotificationManner(notificationManner: string): ShowResourceGroupResponse {
        this['notification_manner'] = notificationManner;
        return this;
    }
    public set notificationManner(notificationManner: string  | undefined) {
        this['notification_manner'] = notificationManner;
    }
    public get notificationManner(): string | undefined {
        return this['notification_manner'];
    }
}