

export class ListInferDeploymentPodsRequest {
    private 'service_id'?: string;
    private 'deployment_id'?: string;
    public name?: string;
    public status?: Array<string>;
    public limit?: number;
    public offset?: string;
    private 'pod_name'?: string;
    private 'pod_id'?: string;
    private 'pod_node_ip'?: string;
    private 'pod_node_name'?: string;
    private 'pod_role_name'?: string;
    private 'pod_ip'?: string;
    public constructor(serviceId?: string, deploymentId?: string, name?: string) { 
        this['service_id'] = serviceId;
        this['deployment_id'] = deploymentId;
        this['name'] = name;
    }
    public withServiceId(serviceId: string): ListInferDeploymentPodsRequest {
        this['service_id'] = serviceId;
        return this;
    }
    public set serviceId(serviceId: string  | undefined) {
        this['service_id'] = serviceId;
    }
    public get serviceId(): string | undefined {
        return this['service_id'];
    }
    public withDeploymentId(deploymentId: string): ListInferDeploymentPodsRequest {
        this['deployment_id'] = deploymentId;
        return this;
    }
    public set deploymentId(deploymentId: string  | undefined) {
        this['deployment_id'] = deploymentId;
    }
    public get deploymentId(): string | undefined {
        return this['deployment_id'];
    }
    public withName(name: string): ListInferDeploymentPodsRequest {
        this['name'] = name;
        return this;
    }
    public withStatus(status: Array<string>): ListInferDeploymentPodsRequest {
        this['status'] = status;
        return this;
    }
    public withLimit(limit: number): ListInferDeploymentPodsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: string): ListInferDeploymentPodsRequest {
        this['offset'] = offset;
        return this;
    }
    public withPodName(podName: string): ListInferDeploymentPodsRequest {
        this['pod_name'] = podName;
        return this;
    }
    public set podName(podName: string  | undefined) {
        this['pod_name'] = podName;
    }
    public get podName(): string | undefined {
        return this['pod_name'];
    }
    public withPodId(podId: string): ListInferDeploymentPodsRequest {
        this['pod_id'] = podId;
        return this;
    }
    public set podId(podId: string  | undefined) {
        this['pod_id'] = podId;
    }
    public get podId(): string | undefined {
        return this['pod_id'];
    }
    public withPodNodeIp(podNodeIp: string): ListInferDeploymentPodsRequest {
        this['pod_node_ip'] = podNodeIp;
        return this;
    }
    public set podNodeIp(podNodeIp: string  | undefined) {
        this['pod_node_ip'] = podNodeIp;
    }
    public get podNodeIp(): string | undefined {
        return this['pod_node_ip'];
    }
    public withPodNodeName(podNodeName: string): ListInferDeploymentPodsRequest {
        this['pod_node_name'] = podNodeName;
        return this;
    }
    public set podNodeName(podNodeName: string  | undefined) {
        this['pod_node_name'] = podNodeName;
    }
    public get podNodeName(): string | undefined {
        return this['pod_node_name'];
    }
    public withPodRoleName(podRoleName: string): ListInferDeploymentPodsRequest {
        this['pod_role_name'] = podRoleName;
        return this;
    }
    public set podRoleName(podRoleName: string  | undefined) {
        this['pod_role_name'] = podRoleName;
    }
    public get podRoleName(): string | undefined {
        return this['pod_role_name'];
    }
    public withPodIp(podIp: string): ListInferDeploymentPodsRequest {
        this['pod_ip'] = podIp;
        return this;
    }
    public set podIp(podIp: string  | undefined) {
        this['pod_ip'] = podIp;
    }
    public get podIp(): string | undefined {
        return this['pod_ip'];
    }
}