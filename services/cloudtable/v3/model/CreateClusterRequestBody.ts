import { ClusterInfoBody } from './ClusterInfoBody';
import { Datastore } from './Datastore';
import { Nics } from './Nics';
import { ResourceTag } from './ResourceTag';


export class CreateClusterRequestBody {
    private 'cluster_name'?: string;
    public datastore?: Datastore;
    private 'availability_zone'?: string;
    public nics?: Array<Nics>;
    private 'cluster_info'?: ClusterInfoBody;
    private 'enterprise_project_id'?: string;
    private 'vpc_id'?: string;
    public dbuserpwd?: string;
    public tags?: Array<ResourceTag>;
    public constructor(clusterName?: string, datastore?: Datastore, availabilityZone?: string, nics?: Array<Nics>, clusterInfo?: ClusterInfoBody, vpcId?: string) { 
        this['cluster_name'] = clusterName;
        this['datastore'] = datastore;
        this['availability_zone'] = availabilityZone;
        this['nics'] = nics;
        this['cluster_info'] = clusterInfo;
        this['vpc_id'] = vpcId;
    }
    public withClusterName(clusterName: string): CreateClusterRequestBody {
        this['cluster_name'] = clusterName;
        return this;
    }
    public set clusterName(clusterName: string  | undefined) {
        this['cluster_name'] = clusterName;
    }
    public get clusterName(): string | undefined {
        return this['cluster_name'];
    }
    public withDatastore(datastore: Datastore): CreateClusterRequestBody {
        this['datastore'] = datastore;
        return this;
    }
    public withAvailabilityZone(availabilityZone: string): CreateClusterRequestBody {
        this['availability_zone'] = availabilityZone;
        return this;
    }
    public set availabilityZone(availabilityZone: string  | undefined) {
        this['availability_zone'] = availabilityZone;
    }
    public get availabilityZone(): string | undefined {
        return this['availability_zone'];
    }
    public withNics(nics: Array<Nics>): CreateClusterRequestBody {
        this['nics'] = nics;
        return this;
    }
    public withClusterInfo(clusterInfo: ClusterInfoBody): CreateClusterRequestBody {
        this['cluster_info'] = clusterInfo;
        return this;
    }
    public set clusterInfo(clusterInfo: ClusterInfoBody  | undefined) {
        this['cluster_info'] = clusterInfo;
    }
    public get clusterInfo(): ClusterInfoBody | undefined {
        return this['cluster_info'];
    }
    public withEnterpriseProjectId(enterpriseProjectId: string): CreateClusterRequestBody {
        this['enterprise_project_id'] = enterpriseProjectId;
        return this;
    }
    public set enterpriseProjectId(enterpriseProjectId: string  | undefined) {
        this['enterprise_project_id'] = enterpriseProjectId;
    }
    public get enterpriseProjectId(): string | undefined {
        return this['enterprise_project_id'];
    }
    public withVpcId(vpcId: string): CreateClusterRequestBody {
        this['vpc_id'] = vpcId;
        return this;
    }
    public set vpcId(vpcId: string  | undefined) {
        this['vpc_id'] = vpcId;
    }
    public get vpcId(): string | undefined {
        return this['vpc_id'];
    }
    public withDbuserpwd(dbuserpwd: string): CreateClusterRequestBody {
        this['dbuserpwd'] = dbuserpwd;
        return this;
    }
    public withTags(tags: Array<ResourceTag>): CreateClusterRequestBody {
        this['tags'] = tags;
        return this;
    }
}