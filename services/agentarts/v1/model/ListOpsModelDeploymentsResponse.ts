import { OpsDeployTaskStatusCount } from './OpsDeployTaskStatusCount';
import { OpsModelDeploymentInfo } from './OpsModelDeploymentInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsModelDeploymentsResponse extends SdkResponse {
    public total?: number;
    private 'status_count'?: OpsDeployTaskStatusCount;
    public deployments?: Array<OpsModelDeploymentInfo>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListOpsModelDeploymentsResponse {
        this['total'] = total;
        return this;
    }
    public withStatusCount(statusCount: OpsDeployTaskStatusCount): ListOpsModelDeploymentsResponse {
        this['status_count'] = statusCount;
        return this;
    }
    public set statusCount(statusCount: OpsDeployTaskStatusCount  | undefined) {
        this['status_count'] = statusCount;
    }
    public get statusCount(): OpsDeployTaskStatusCount | undefined {
        return this['status_count'];
    }
    public withDeployments(deployments: Array<OpsModelDeploymentInfo>): ListOpsModelDeploymentsResponse {
        this['deployments'] = deployments;
        return this;
    }
}