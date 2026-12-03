import { BatchDeleteAssistAuthConfigRequest } from './BatchDeleteAssistAuthConfigRequest';


export class BatchDeleteAssistAuthConfigsRequest {
    public body?: BatchDeleteAssistAuthConfigRequest;
    public constructor() { 
    }
    public withBody(body: BatchDeleteAssistAuthConfigRequest): BatchDeleteAssistAuthConfigsRequest {
        this['body'] = body;
        return this;
    }
}