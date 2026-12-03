import { BatchDeleteOpsEvaluatorRequestBody } from './BatchDeleteOpsEvaluatorRequestBody';


export class BatchDeleteOpsEvaluatorRequest {
    public body?: BatchDeleteOpsEvaluatorRequestBody;
    public constructor() { 
    }
    public withBody(body: BatchDeleteOpsEvaluatorRequestBody): BatchDeleteOpsEvaluatorRequest {
        this['body'] = body;
        return this;
    }
}