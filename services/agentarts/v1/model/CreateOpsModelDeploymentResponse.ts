import { OpsTuningTargetAgent } from './OpsTuningTargetAgent';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateOpsModelDeploymentResponse extends SdkResponse {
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
    public status?: CreateOpsModelDeploymentResponseStatusEnum | string;
    private 'created_at'?: number;
    private 'fail_reason'?: string;
    public constructor() { 
        super();
    }
    public withId(id: string): CreateOpsModelDeploymentResponse {
        this['id'] = id;
        return this;
    }
    public withTaskId(taskId: string): CreateOpsModelDeploymentResponse {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withProductId(productId: string): CreateOpsModelDeploymentResponse {
        this['product_id'] = productId;
        return this;
    }
    public set productId(productId: string  | undefined) {
        this['product_id'] = productId;
    }
    public get productId(): string | undefined {
        return this['product_id'];
    }
    public withTaskName(taskName: string): CreateOpsModelDeploymentResponse {
        this['task_name'] = taskName;
        return this;
    }
    public set taskName(taskName: string  | undefined) {
        this['task_name'] = taskName;
    }
    public get taskName(): string | undefined {
        return this['task_name'];
    }
    public withAgent(agent: OpsTuningTargetAgent): CreateOpsModelDeploymentResponse {
        this['agent'] = agent;
        return this;
    }
    public withModelName(modelName: string): CreateOpsModelDeploymentResponse {
        this['model_name'] = modelName;
        return this;
    }
    public set modelName(modelName: string  | undefined) {
        this['model_name'] = modelName;
    }
    public get modelName(): string | undefined {
        return this['model_name'];
    }
    public withMaServiceId(maServiceId: string): CreateOpsModelDeploymentResponse {
        this['ma_service_id'] = maServiceId;
        return this;
    }
    public set maServiceId(maServiceId: string  | undefined) {
        this['ma_service_id'] = maServiceId;
    }
    public get maServiceId(): string | undefined {
        return this['ma_service_id'];
    }
    public withModelProviderId(modelProviderId: string): CreateOpsModelDeploymentResponse {
        this['model_provider_id'] = modelProviderId;
        return this;
    }
    public set modelProviderId(modelProviderId: string  | undefined) {
        this['model_provider_id'] = modelProviderId;
    }
    public get modelProviderId(): string | undefined {
        return this['model_provider_id'];
    }
    public withModelServiceId(modelServiceId: string): CreateOpsModelDeploymentResponse {
        this['model_service_id'] = modelServiceId;
        return this;
    }
    public set modelServiceId(modelServiceId: string  | undefined) {
        this['model_service_id'] = modelServiceId;
    }
    public get modelServiceId(): string | undefined {
        return this['model_service_id'];
    }
    public withModelServiceName(modelServiceName: string): CreateOpsModelDeploymentResponse {
        this['model_service_name'] = modelServiceName;
        return this;
    }
    public set modelServiceName(modelServiceName: string  | undefined) {
        this['model_service_name'] = modelServiceName;
    }
    public get modelServiceName(): string | undefined {
        return this['model_service_name'];
    }
    public withApiUrl(apiUrl: string): CreateOpsModelDeploymentResponse {
        this['api_url'] = apiUrl;
        return this;
    }
    public set apiUrl(apiUrl: string  | undefined) {
        this['api_url'] = apiUrl;
    }
    public get apiUrl(): string | undefined {
        return this['api_url'];
    }
    public withStatus(status: CreateOpsModelDeploymentResponseStatusEnum | string): CreateOpsModelDeploymentResponse {
        this['status'] = status;
        return this;
    }
    public withCreatedAt(createdAt: number): CreateOpsModelDeploymentResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: number  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): number | undefined {
        return this['created_at'];
    }
    public withFailReason(failReason: string): CreateOpsModelDeploymentResponse {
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
export enum CreateOpsModelDeploymentResponseStatusEnum {
    DEPLOYING = 'deploying',
    RUNNING = 'running',
    STOPPING = 'stopping',
    STOPPED = 'stopped',
    STARTING = 'starting',
    FAIL = 'fail',
    DELETING = 'deleting',
    ACCESS_FAIL = 'access_fail'
}
