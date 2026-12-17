import { ClusterDatastore } from './ClusterDatastore';
import { ResourceTag } from './ResourceTag';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowClusterDetailResponse extends SdkResponse {
    public actions?: Array<string>;
    private 'actions_count'?: Array<string>;
    public tags?: Array<ResourceTag>;
    private 'cluster_id'?: string;
    private 'cluster_name'?: string;
    private 'cluster_alias'?: string;
    public status?: ShowClusterDetailResponseStatusEnum | string;
    public datastore?: ClusterDatastore;
    private 'availability_zone'?: string;
    private 'created_at'?: string;
    private 'updated_at'?: string;
    private 'vpc_id'?: string;
    private 'subnet_id'?: string;
    private 'security_group_id'?: string;
    private 'X-Request-Id'?: string;
    public constructor() { 
        super();
    }
    public withActions(actions: Array<string>): ShowClusterDetailResponse {
        this['actions'] = actions;
        return this;
    }
    public withActionsCount(actionsCount: Array<string>): ShowClusterDetailResponse {
        this['actions_count'] = actionsCount;
        return this;
    }
    public set actionsCount(actionsCount: Array<string>  | undefined) {
        this['actions_count'] = actionsCount;
    }
    public get actionsCount(): Array<string> | undefined {
        return this['actions_count'];
    }
    public withTags(tags: Array<ResourceTag>): ShowClusterDetailResponse {
        this['tags'] = tags;
        return this;
    }
    public withClusterId(clusterId: string): ShowClusterDetailResponse {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withClusterName(clusterName: string): ShowClusterDetailResponse {
        this['cluster_name'] = clusterName;
        return this;
    }
    public set clusterName(clusterName: string  | undefined) {
        this['cluster_name'] = clusterName;
    }
    public get clusterName(): string | undefined {
        return this['cluster_name'];
    }
    public withClusterAlias(clusterAlias: string): ShowClusterDetailResponse {
        this['cluster_alias'] = clusterAlias;
        return this;
    }
    public set clusterAlias(clusterAlias: string  | undefined) {
        this['cluster_alias'] = clusterAlias;
    }
    public get clusterAlias(): string | undefined {
        return this['cluster_alias'];
    }
    public withStatus(status: ShowClusterDetailResponseStatusEnum | string): ShowClusterDetailResponse {
        this['status'] = status;
        return this;
    }
    public withDatastore(datastore: ClusterDatastore): ShowClusterDetailResponse {
        this['datastore'] = datastore;
        return this;
    }
    public withAvailabilityZone(availabilityZone: string): ShowClusterDetailResponse {
        this['availability_zone'] = availabilityZone;
        return this;
    }
    public set availabilityZone(availabilityZone: string  | undefined) {
        this['availability_zone'] = availabilityZone;
    }
    public get availabilityZone(): string | undefined {
        return this['availability_zone'];
    }
    public withCreatedAt(createdAt: string): ShowClusterDetailResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: string  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): string | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: string): ShowClusterDetailResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: string  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): string | undefined {
        return this['updated_at'];
    }
    public withVpcId(vpcId: string): ShowClusterDetailResponse {
        this['vpc_id'] = vpcId;
        return this;
    }
    public set vpcId(vpcId: string  | undefined) {
        this['vpc_id'] = vpcId;
    }
    public get vpcId(): string | undefined {
        return this['vpc_id'];
    }
    public withSubnetId(subnetId: string): ShowClusterDetailResponse {
        this['subnet_id'] = subnetId;
        return this;
    }
    public set subnetId(subnetId: string  | undefined) {
        this['subnet_id'] = subnetId;
    }
    public get subnetId(): string | undefined {
        return this['subnet_id'];
    }
    public withSecurityGroupId(securityGroupId: string): ShowClusterDetailResponse {
        this['security_group_id'] = securityGroupId;
        return this;
    }
    public set securityGroupId(securityGroupId: string  | undefined) {
        this['security_group_id'] = securityGroupId;
    }
    public get securityGroupId(): string | undefined {
        return this['security_group_id'];
    }
    public withXRequestId(xRequestId: string): ShowClusterDetailResponse {
        this['X-Request-Id'] = xRequestId;
        return this;
    }
    public set xRequestId(xRequestId: string  | undefined) {
        this['X-Request-Id'] = xRequestId;
    }
    public get xRequestId(): string | undefined {
        return this['X-Request-Id'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowClusterDetailResponseStatusEnum {
    ACTIVE = 'ACTIVE',
    BUILD = 'BUILD',
    DELETE = 'DELETE',
    DOWN = 'DOWN',
    ERROR = 'ERROR',
    PENDING_DELETE = 'PENDING_DELETE',
    PENDING_UPDATE = 'PENDING_UPDATE',
    UNKNOWN = 'UNKNOWN'
}
