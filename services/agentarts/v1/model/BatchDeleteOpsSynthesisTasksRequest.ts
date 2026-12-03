import { BatchDeleteOpsSynthesisTasksRequestBody } from './BatchDeleteOpsSynthesisTasksRequestBody';


export class BatchDeleteOpsSynthesisTasksRequest {
    public body?: BatchDeleteOpsSynthesisTasksRequestBody;
    public constructor() { 
    }
    public withBody(body: BatchDeleteOpsSynthesisTasksRequestBody): BatchDeleteOpsSynthesisTasksRequest {
        this['body'] = body;
        return this;
    }
}