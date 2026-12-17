

export class DeleteInferDeploymentPodRequest {
    private 'service_id'?: string;
    private 'deployment_name'?: string;
    private 'instance_name'?: string;
    public name?: string;
    public force?: boolean;
    public constructor(serviceId?: string, deploymentName?: string, instanceName?: string, name?: string) { 
        this['service_id'] = serviceId;
        this['deployment_name'] = deploymentName;
        this['instance_name'] = instanceName;
        this['name'] = name;
    }
    public withServiceId(serviceId: string): DeleteInferDeploymentPodRequest {
        this['service_id'] = serviceId;
        return this;
    }
    public set serviceId(serviceId: string  | undefined) {
        this['service_id'] = serviceId;
    }
    public get serviceId(): string | undefined {
        return this['service_id'];
    }
    public withDeploymentName(deploymentName: string): DeleteInferDeploymentPodRequest {
        this['deployment_name'] = deploymentName;
        return this;
    }
    public set deploymentName(deploymentName: string  | undefined) {
        this['deployment_name'] = deploymentName;
    }
    public get deploymentName(): string | undefined {
        return this['deployment_name'];
    }
    public withInstanceName(instanceName: string): DeleteInferDeploymentPodRequest {
        this['instance_name'] = instanceName;
        return this;
    }
    public set instanceName(instanceName: string  | undefined) {
        this['instance_name'] = instanceName;
    }
    public get instanceName(): string | undefined {
        return this['instance_name'];
    }
    public withName(name: string): DeleteInferDeploymentPodRequest {
        this['name'] = name;
        return this;
    }
    public withForce(force: boolean): DeleteInferDeploymentPodRequest {
        this['force'] = force;
        return this;
    }
}