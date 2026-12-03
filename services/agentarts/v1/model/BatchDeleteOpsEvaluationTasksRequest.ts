import { BatchDeleteOpsEvaluationTasksRequestBody } from './BatchDeleteOpsEvaluationTasksRequestBody';


export class BatchDeleteOpsEvaluationTasksRequest {
    public body?: BatchDeleteOpsEvaluationTasksRequestBody;
    public constructor() { 
    }
    public withBody(body: BatchDeleteOpsEvaluationTasksRequestBody): BatchDeleteOpsEvaluationTasksRequest {
        this['body'] = body;
        return this;
    }
}