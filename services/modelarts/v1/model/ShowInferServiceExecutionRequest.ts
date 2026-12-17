

export class ShowInferServiceExecutionRequest {
    private 'service_id'?: string;
    private 'instance_group'?: string;
    private 'instance_name'?: string;
    private 'pod_name'?: string;
    public constructor(serviceId?: string, instanceGroup?: string, instanceName?: string, podName?: string) { 
        this['service_id'] = serviceId;
        this['instance_group'] = instanceGroup;
        this['instance_name'] = instanceName;
        this['pod_name'] = podName;
    }
    public withServiceId(serviceId: string): ShowInferServiceExecutionRequest {
        this['service_id'] = serviceId;
        return this;
    }
    public set serviceId(serviceId: string  | undefined) {
        this['service_id'] = serviceId;
    }
    public get serviceId(): string | undefined {
        return this['service_id'];
    }
    public withInstanceGroup(instanceGroup: string): ShowInferServiceExecutionRequest {
        this['instance_group'] = instanceGroup;
        return this;
    }
    public set instanceGroup(instanceGroup: string  | undefined) {
        this['instance_group'] = instanceGroup;
    }
    public get instanceGroup(): string | undefined {
        return this['instance_group'];
    }
    public withInstanceName(instanceName: string): ShowInferServiceExecutionRequest {
        this['instance_name'] = instanceName;
        return this;
    }
    public set instanceName(instanceName: string  | undefined) {
        this['instance_name'] = instanceName;
    }
    public get instanceName(): string | undefined {
        return this['instance_name'];
    }
    public withPodName(podName: string): ShowInferServiceExecutionRequest {
        this['pod_name'] = podName;
        return this;
    }
    public set podName(podName: string  | undefined) {
        this['pod_name'] = podName;
    }
    public get podName(): string | undefined {
        return this['pod_name'];
    }
}