import { ListOpsEvaluationTasksRequestBody } from './ListOpsEvaluationTasksRequestBody';


export class ListOpsEvaluationTasksRequest {
    public body?: ListOpsEvaluationTasksRequestBody;
    public constructor() { 
    }
    public withBody(body: ListOpsEvaluationTasksRequestBody): ListOpsEvaluationTasksRequest {
        this['body'] = body;
        return this;
    }
}