import { ClusterDatastore } from './ClusterDatastore';
import { ResourceTag } from './ResourceTag';


export class ClusterSummary {
    private 'cluster_id'?: string;
    private 'cluster_name'?: string;
    private 'cluster_alias'?: string;
    public actions?: Array<string>;
    private 'actions_count'?: Array<string>;
    public tags?: Array<ResourceTag>;
    public status?: ClusterSummaryStatusEnum | string;
    public datastore?: ClusterDatastore;
    private 'availability_zone'?: string;
    private 'created_at'?: string;
    public constructor(clusterId?: string, clusterName?: string, actions?: Array<string>, actionsCount?: Array<string>, tags?: Array<ResourceTag>, status?: string, datastore?: ClusterDatastore) { 
        this['cluster_id'] = clusterId;
        this['cluster_name'] = clusterName;
        this['actions'] = actions;
        this['actions_count'] = actionsCount;
        this['tags'] = tags;
        this['status'] = status;
        this['datastore'] = datastore;
    }
    public withClusterId(clusterId: string): ClusterSummary {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withClusterName(clusterName: string): ClusterSummary {
        this['cluster_name'] = clusterName;
        return this;
    }
    public set clusterName(clusterName: string  | undefined) {
        this['cluster_name'] = clusterName;
    }
    public get clusterName(): string | undefined {
        return this['cluster_name'];
    }
    public withClusterAlias(clusterAlias: string): ClusterSummary {
        this['cluster_alias'] = clusterAlias;
        return this;
    }
    public set clusterAlias(clusterAlias: string  | undefined) {
        this['cluster_alias'] = clusterAlias;
    }
    public get clusterAlias(): string | undefined {
        return this['cluster_alias'];
    }
    public withActions(actions: Array<string>): ClusterSummary {
        this['actions'] = actions;
        return this;
    }
    public withActionsCount(actionsCount: Array<string>): ClusterSummary {
        this['actions_count'] = actionsCount;
        return this;
    }
    public set actionsCount(actionsCount: Array<string>  | undefined) {
        this['actions_count'] = actionsCount;
    }
    public get actionsCount(): Array<string> | undefined {
        return this['actions_count'];
    }
    public withTags(tags: Array<ResourceTag>): ClusterSummary {
        this['tags'] = tags;
        return this;
    }
    public withStatus(status: ClusterSummaryStatusEnum | string): ClusterSummary {
        this['status'] = status;
        return this;
    }
    public withDatastore(datastore: ClusterDatastore): ClusterSummary {
        this['datastore'] = datastore;
        return this;
    }
    public withAvailabilityZone(availabilityZone: string): ClusterSummary {
        this['availability_zone'] = availabilityZone;
        return this;
    }
    public set availabilityZone(availabilityZone: string  | undefined) {
        this['availability_zone'] = availabilityZone;
    }
    public get availabilityZone(): string | undefined {
        return this['availability_zone'];
    }
    public withCreatedAt(createdAt: string): ClusterSummary {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: string  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): string | undefined {
        return this['created_at'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ClusterSummaryStatusEnum {
    ACTIVE = 'ACTIVE',
    BUILD = 'BUILD',
    DELETE = 'DELETE',
    DOWN = 'DOWN',
    ERROR = 'ERROR',
    PENDING_DELETE = 'PENDING_DELETE',
    PENDING_UPDATE = 'PENDING_UPDATE',
    UNKNOWN = 'UNKNOWN'
}
