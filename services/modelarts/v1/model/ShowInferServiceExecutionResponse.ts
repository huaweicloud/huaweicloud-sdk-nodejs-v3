
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowInferServiceExecutionResponse extends SdkResponse {
    public endpoint?: string;
    private 'pod_name'?: string;
    private 'pod_status'?: string;
    private 'container_name'?: string;
    public namespace?: string;
    private 'cluster_token'?: string;
    public constructor() { 
        super();
    }
    public withEndpoint(endpoint: string): ShowInferServiceExecutionResponse {
        this['endpoint'] = endpoint;
        return this;
    }
    public withPodName(podName: string): ShowInferServiceExecutionResponse {
        this['pod_name'] = podName;
        return this;
    }
    public set podName(podName: string  | undefined) {
        this['pod_name'] = podName;
    }
    public get podName(): string | undefined {
        return this['pod_name'];
    }
    public withPodStatus(podStatus: string): ShowInferServiceExecutionResponse {
        this['pod_status'] = podStatus;
        return this;
    }
    public set podStatus(podStatus: string  | undefined) {
        this['pod_status'] = podStatus;
    }
    public get podStatus(): string | undefined {
        return this['pod_status'];
    }
    public withContainerName(containerName: string): ShowInferServiceExecutionResponse {
        this['container_name'] = containerName;
        return this;
    }
    public set containerName(containerName: string  | undefined) {
        this['container_name'] = containerName;
    }
    public get containerName(): string | undefined {
        return this['container_name'];
    }
    public withNamespace(namespace: string): ShowInferServiceExecutionResponse {
        this['namespace'] = namespace;
        return this;
    }
    public withClusterToken(clusterToken: string): ShowInferServiceExecutionResponse {
        this['cluster_token'] = clusterToken;
        return this;
    }
    public set clusterToken(clusterToken: string  | undefined) {
        this['cluster_token'] = clusterToken;
    }
    public get clusterToken(): string | undefined {
        return this['cluster_token'];
    }
}