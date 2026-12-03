import { BatchCreateOpsModelTuningTaskTagsRequestBody } from './BatchCreateOpsModelTuningTaskTagsRequestBody';


export class BatchCreateOpsModelTuningTaskTagsRequest {
    private 'task_id'?: string;
    public body?: BatchCreateOpsModelTuningTaskTagsRequestBody;
    public constructor(taskId?: string) { 
        this['task_id'] = taskId;
    }
    public withTaskId(taskId: string): BatchCreateOpsModelTuningTaskTagsRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withBody(body: BatchCreateOpsModelTuningTaskTagsRequestBody): BatchCreateOpsModelTuningTaskTagsRequest {
        this['body'] = body;
        return this;
    }
}