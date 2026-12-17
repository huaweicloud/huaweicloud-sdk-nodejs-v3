

export class ListInferDeploymentPodEventsRequest {
    private 'service_id'?: string;
    private 'deployment_name'?: string;
    private 'instance_name'?: string;
    public name?: string;
    private 'start_time'?: string;
    private 'end_time'?: string;
    public constructor(serviceId?: string, deploymentName?: string, instanceName?: string, name?: string) { 
        this['service_id'] = serviceId;
        this['deployment_name'] = deploymentName;
        this['instance_name'] = instanceName;
        this['name'] = name;
    }
    public withServiceId(serviceId: string): ListInferDeploymentPodEventsRequest {
        this['service_id'] = serviceId;
        return this;
    }
    public set serviceId(serviceId: string  | undefined) {
        this['service_id'] = serviceId;
    }
    public get serviceId(): string | undefined {
        return this['service_id'];
    }
    public withDeploymentName(deploymentName: string): ListInferDeploymentPodEventsRequest {
        this['deployment_name'] = deploymentName;
        return this;
    }
    public set deploymentName(deploymentName: string  | undefined) {
        this['deployment_name'] = deploymentName;
    }
    public get deploymentName(): string | undefined {
        return this['deployment_name'];
    }
    public withInstanceName(instanceName: string): ListInferDeploymentPodEventsRequest {
        this['instance_name'] = instanceName;
        return this;
    }
    public set instanceName(instanceName: string  | undefined) {
        this['instance_name'] = instanceName;
    }
    public get instanceName(): string | undefined {
        return this['instance_name'];
    }
    public withName(name: string): ListInferDeploymentPodEventsRequest {
        this['name'] = name;
        return this;
    }
    public withStartTime(startTime: string): ListInferDeploymentPodEventsRequest {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: string  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): string | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: string): ListInferDeploymentPodEventsRequest {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: string  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): string | undefined {
        return this['end_time'];
    }
}