import { ClusterInstanceDetail } from './ClusterInstanceDetail';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListClusterInstancesResponse extends SdkResponse {
    private 'cluster_instance_details'?: Array<ClusterInstanceDetail>;
    private 'X-Request-Id'?: string;
    public constructor() { 
        super();
    }
    public withClusterInstanceDetails(clusterInstanceDetails: Array<ClusterInstanceDetail>): ListClusterInstancesResponse {
        this['cluster_instance_details'] = clusterInstanceDetails;
        return this;
    }
    public set clusterInstanceDetails(clusterInstanceDetails: Array<ClusterInstanceDetail>  | undefined) {
        this['cluster_instance_details'] = clusterInstanceDetails;
    }
    public get clusterInstanceDetails(): Array<ClusterInstanceDetail> | undefined {
        return this['cluster_instance_details'];
    }
    public withXRequestId(xRequestId: string): ListClusterInstancesResponse {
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