

export class ListInferDeploymentInstancesRequest {
    private 'service_id'?: string;
    private 'deployment_id'?: string;
    public status?: Array<string>;
    public limit?: number;
    public offset?: string;
    private 'instance_name'?: string;
    public constructor(serviceId?: string, deploymentId?: string) { 
        this['service_id'] = serviceId;
        this['deployment_id'] = deploymentId;
    }
    public withServiceId(serviceId: string): ListInferDeploymentInstancesRequest {
        this['service_id'] = serviceId;
        return this;
    }
    public set serviceId(serviceId: string  | undefined) {
        this['service_id'] = serviceId;
    }
    public get serviceId(): string | undefined {
        return this['service_id'];
    }
    public withDeploymentId(deploymentId: string): ListInferDeploymentInstancesRequest {
        this['deployment_id'] = deploymentId;
        return this;
    }
    public set deploymentId(deploymentId: string  | undefined) {
        this['deployment_id'] = deploymentId;
    }
    public get deploymentId(): string | undefined {
        return this['deployment_id'];
    }
    public withStatus(status: Array<string>): ListInferDeploymentInstancesRequest {
        this['status'] = status;
        return this;
    }
    public withLimit(limit: number): ListInferDeploymentInstancesRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: string): ListInferDeploymentInstancesRequest {
        this['offset'] = offset;
        return this;
    }
    public withInstanceName(instanceName: string): ListInferDeploymentInstancesRequest {
        this['instance_name'] = instanceName;
        return this;
    }
    public set instanceName(instanceName: string  | undefined) {
        this['instance_name'] = instanceName;
    }
    public get instanceName(): string | undefined {
        return this['instance_name'];
    }
}