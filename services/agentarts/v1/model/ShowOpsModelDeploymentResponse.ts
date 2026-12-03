import { OpsModelDeploymentInfo } from './OpsModelDeploymentInfo';
import { OpsTuningTargetAgent } from './OpsTuningTargetAgent';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsModelDeploymentResponse extends SdkResponse {
    public id?: string;
    private 'task_id'?: string;
    private 'product_id'?: string;
    private 'task_name'?: string;
    public agent?: OpsTuningTargetAgent;
    private 'model_name'?: string;
    private 'ma_service_id'?: string;
    private 'model_provider_id'?: string;
    private 'model_service_id'?: string;
    private 'model_service_name'?: string;
    private 'api_url'?: string;
    public status?: ShowOpsModelDeploymentResponseStatusEnum | string;
    private 'created_at'?: number;
    private 'fail_reason'?: string;
    public constructor() { 
        super();
    }
    public withId(id: string): ShowOpsModelDeploymentResponse {
        this['id'] = id;
        return this;
    }
    public withTaskId(taskId: string): ShowOpsModelDeploymentResponse {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withProductId(productId: string): ShowOpsModelDeploymentResponse {
        this['product_id'] = productId;
        return this;
    }
    public set productId(productId: string  | undefined) {
        this['product_id'] = productId;
    }
    public get productId(): string | undefined {
        return this['product_id'];
    }
    public withTaskName(taskName: string): ShowOpsModelDeploymentResponse {
        this['task_name'] = taskName;
        return this;
    }
    public set taskName(taskName: string  | undefined) {
        this['task_name'] = taskName;
    }
    public get taskName(): string | undefined {
        return this['task_name'];
    }
    public withAgent(agent: OpsTuningTargetAgent): ShowOpsModelDeploymentResponse {
        this['agent'] = agent;
        return this;
    }
    public withModelName(modelName: string): ShowOpsModelDeploymentResponse {
        this['model_name'] = modelName;
        return this;
    }
    public set modelName(modelName: string  | undefined) {
        this['model_name'] = modelName;
    }
    public get modelName(): string | undefined {
        return this['model_name'];
    }
    public withMaServiceId(maServiceId: string): ShowOpsModelDeploymentResponse {
        this['ma_service_id'] = maServiceId;
        return this;
    }
    public set maServiceId(maServiceId: string  | undefined) {
        this['ma_service_id'] = maServiceId;
    }
    public get maServiceId(): string | undefined {
        return this['ma_service_id'];
    }
    public withModelProviderId(modelProviderId: string): ShowOpsModelDeploymentResponse {
        this['model_provider_id'] = modelProviderId;
        return this;
    }
    public set modelProviderId(modelProviderId: string  | undefined) {
        this['model_provider_id'] = modelProviderId;
    }
    public get modelProviderId(): string | undefined {
        return this['model_provider_id'];
    }
    public withModelServiceId(modelServiceId: string): ShowOpsModelDeploymentResponse {
        this['model_service_id'] = modelServiceId;
        return this;
    }
    public set modelServiceId(modelServiceId: string  | undefined) {
        this['model_service_id'] = modelServiceId;
    }
    public get modelServiceId(): string | undefined {
        return this['model_service_id'];
    }
    public withModelServiceName(modelServiceName: string): ShowOpsModelDeploymentResponse {
        this['model_service_name'] = modelServiceName;
        return this;
    }
    public set modelServiceName(modelServiceName: string  | undefined) {
        this['model_service_name'] = modelServiceName;
    }
    public get modelServiceName(): string | undefined {
        return this['model_service_name'];
    }
    public withApiUrl(apiUrl: string): ShowOpsModelDeploymentResponse {
        this['api_url'] = apiUrl;
        return this;
    }
    public set apiUrl(apiUrl: string  | undefined) {
        this['api_url'] = apiUrl;
    }
    public get apiUrl(): string | undefined {
        return this['api_url'];
    }
    public withStatus(status: ShowOpsModelDeploymentResponseStatusEnum | string): ShowOpsModelDeploymentResponse {
        this['status'] = status;
        return this;
    }
    public withCreatedAt(createdAt: number): ShowOpsModelDeploymentResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: number  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): number | undefined {
        return this['created_at'];
    }
    public withFailReason(failReason: string): ShowOpsModelDeploymentResponse {
        this['fail_reason'] = failReason;
        return this;
    }
    public set failReason(failReason: string  | undefined) {
        this['fail_reason'] = failReason;
    }
    public get failReason(): string | undefined {
        return this['fail_reason'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowOpsModelDeploymentResponseStatusEnum {
    DEPLOYING = 'deploying',
    RUNNING = 'running',
    STOPPING = 'stopping',
    STOPPED = 'stopped',
    STARTING = 'starting',
    FAIL = 'fail',
    DELETING = 'deleting',
    ACCESS_FAIL = 'access_fail'
}
