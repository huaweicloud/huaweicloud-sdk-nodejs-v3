

export class ListOpsModelDeploymentsRequest {
    public offset?: number;
    public limit?: number;
    private 'task_id'?: string;
    public status?: ListOpsModelDeploymentsRequestStatusEnum | string;
    private 'model_service_name'?: string;
    private 'model_name'?: string;
    public constructor() { 
    }
    public withOffset(offset: number): ListOpsModelDeploymentsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsModelDeploymentsRequest {
        this['limit'] = limit;
        return this;
    }
    public withTaskId(taskId: string): ListOpsModelDeploymentsRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withStatus(status: ListOpsModelDeploymentsRequestStatusEnum | string): ListOpsModelDeploymentsRequest {
        this['status'] = status;
        return this;
    }
    public withModelServiceName(modelServiceName: string): ListOpsModelDeploymentsRequest {
        this['model_service_name'] = modelServiceName;
        return this;
    }
    public set modelServiceName(modelServiceName: string  | undefined) {
        this['model_service_name'] = modelServiceName;
    }
    public get modelServiceName(): string | undefined {
        return this['model_service_name'];
    }
    public withModelName(modelName: string): ListOpsModelDeploymentsRequest {
        this['model_name'] = modelName;
        return this;
    }
    public set modelName(modelName: string  | undefined) {
        this['model_name'] = modelName;
    }
    public get modelName(): string | undefined {
        return this['model_name'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListOpsModelDeploymentsRequestStatusEnum {
    DEPLOYING = 'deploying',
    RUNNING = 'running',
    STOPPING = 'stopping',
    STOPPED = 'stopped',
    STARTING = 'starting',
    FAIL = 'fail',
    DELETING = 'deleting',
    ACCESS_FAIL = 'access_fail'
}
