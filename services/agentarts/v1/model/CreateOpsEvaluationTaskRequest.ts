import { CreateOpsEvaluationTaskRequestBody } from './CreateOpsEvaluationTaskRequestBody';


export class CreateOpsEvaluationTaskRequest {
    public body?: CreateOpsEvaluationTaskRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateOpsEvaluationTaskRequestBody): CreateOpsEvaluationTaskRequest {
        this['body'] = body;
        return this;
    }
}