import { BatchAddOpsEvaluationTaskCustomLabelsRequestBody } from './BatchAddOpsEvaluationTaskCustomLabelsRequestBody';


export class BatchAddOpsEvaluationTaskCustomLabelsRequest {
    private 'task_id'?: string;
    public body?: BatchAddOpsEvaluationTaskCustomLabelsRequestBody;
    public constructor(taskId?: string) { 
        this['task_id'] = taskId;
    }
    public withTaskId(taskId: string): BatchAddOpsEvaluationTaskCustomLabelsRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withBody(body: BatchAddOpsEvaluationTaskCustomLabelsRequestBody): BatchAddOpsEvaluationTaskCustomLabelsRequest {
        this['body'] = body;
        return this;
    }
}