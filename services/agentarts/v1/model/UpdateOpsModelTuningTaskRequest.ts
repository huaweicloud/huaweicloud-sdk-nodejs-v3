import { UpdateOpsModelTuningTaskRequestBody } from './UpdateOpsModelTuningTaskRequestBody';


export class UpdateOpsModelTuningTaskRequest {
    private 'task_id'?: string;
    public body?: UpdateOpsModelTuningTaskRequestBody;
    public constructor(taskId?: string) { 
        this['task_id'] = taskId;
    }
    public withTaskId(taskId: string): UpdateOpsModelTuningTaskRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withBody(body: UpdateOpsModelTuningTaskRequestBody): UpdateOpsModelTuningTaskRequest {
        this['body'] = body;
        return this;
    }
}