import { BatchDeletePodRequestBody } from './BatchDeletePodRequestBody';


export class BatchDeleteInferDeploymentPodRequest {
    private 'service_id'?: string;
    private 'deployment_name'?: string;
    private 'instance_name'?: string;
    public body?: BatchDeletePodRequestBody;
    public constructor(serviceId?: string, deploymentName?: string, instanceName?: string) { 
        this['service_id'] = serviceId;
        this['deployment_name'] = deploymentName;
        this['instance_name'] = instanceName;
    }
    public withServiceId(serviceId: string): BatchDeleteInferDeploymentPodRequest {
        this['service_id'] = serviceId;
        return this;
    }
    public set serviceId(serviceId: string  | undefined) {
        this['service_id'] = serviceId;
    }
    public get serviceId(): string | undefined {
        return this['service_id'];
    }
    public withDeploymentName(deploymentName: string): BatchDeleteInferDeploymentPodRequest {
        this['deployment_name'] = deploymentName;
        return this;
    }
    public set deploymentName(deploymentName: string  | undefined) {
        this['deployment_name'] = deploymentName;
    }
    public get deploymentName(): string | undefined {
        return this['deployment_name'];
    }
    public withInstanceName(instanceName: string): BatchDeleteInferDeploymentPodRequest {
        this['instance_name'] = instanceName;
        return this;
    }
    public set instanceName(instanceName: string  | undefined) {
        this['instance_name'] = instanceName;
    }
    public get instanceName(): string | undefined {
        return this['instance_name'];
    }
    public withBody(body: BatchDeletePodRequestBody): BatchDeleteInferDeploymentPodRequest {
        this['body'] = body;
        return this;
    }
}