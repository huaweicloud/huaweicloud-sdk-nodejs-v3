import { ListOpsEvaluationTaskResultsRequestBody } from './ListOpsEvaluationTaskResultsRequestBody';


export class ListOpsEvaluationTaskResultsRequest {
    private 'task_id'?: string;
    public body?: ListOpsEvaluationTaskResultsRequestBody;
    public constructor(taskId?: string) { 
        this['task_id'] = taskId;
    }
    public withTaskId(taskId: string): ListOpsEvaluationTaskResultsRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withBody(body: ListOpsEvaluationTaskResultsRequestBody): ListOpsEvaluationTaskResultsRequest {
        this['body'] = body;
        return this;
    }
}