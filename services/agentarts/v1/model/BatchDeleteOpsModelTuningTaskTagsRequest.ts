import { BatchDeleteOpsModelTuningTaskTagsRequestBody } from './BatchDeleteOpsModelTuningTaskTagsRequestBody';


export class BatchDeleteOpsModelTuningTaskTagsRequest {
    private 'task_id'?: string;
    public body?: BatchDeleteOpsModelTuningTaskTagsRequestBody;
    public constructor(taskId?: string) { 
        this['task_id'] = taskId;
    }
    public withTaskId(taskId: string): BatchDeleteOpsModelTuningTaskTagsRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withBody(body: BatchDeleteOpsModelTuningTaskTagsRequestBody): BatchDeleteOpsModelTuningTaskTagsRequest {
        this['body'] = body;
        return this;
    }
}