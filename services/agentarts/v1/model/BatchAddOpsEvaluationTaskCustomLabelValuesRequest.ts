import { BatchAddOpsEvaluationTaskCustomLabelValuesRequestBody } from './BatchAddOpsEvaluationTaskCustomLabelValuesRequestBody';


export class BatchAddOpsEvaluationTaskCustomLabelValuesRequest {
    private 'task_id'?: string;
    public body?: BatchAddOpsEvaluationTaskCustomLabelValuesRequestBody;
    public constructor(taskId?: string) { 
        this['task_id'] = taskId;
    }
    public withTaskId(taskId: string): BatchAddOpsEvaluationTaskCustomLabelValuesRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withBody(body: BatchAddOpsEvaluationTaskCustomLabelValuesRequestBody): BatchAddOpsEvaluationTaskCustomLabelValuesRequest {
        this['body'] = body;
        return this;
    }
}