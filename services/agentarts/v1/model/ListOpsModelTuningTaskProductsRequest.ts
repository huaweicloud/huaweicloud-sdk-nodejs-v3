

export class ListOpsModelTuningTaskProductsRequest {
    private 'task_id'?: string;
    public offset?: number;
    public limit?: number;
    public name?: string;
    public constructor(taskId?: string) { 
        this['task_id'] = taskId;
    }
    public withTaskId(taskId: string): ListOpsModelTuningTaskProductsRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withOffset(offset: number): ListOpsModelTuningTaskProductsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsModelTuningTaskProductsRequest {
        this['limit'] = limit;
        return this;
    }
    public withName(name: string): ListOpsModelTuningTaskProductsRequest {
        this['name'] = name;
        return this;
    }
}