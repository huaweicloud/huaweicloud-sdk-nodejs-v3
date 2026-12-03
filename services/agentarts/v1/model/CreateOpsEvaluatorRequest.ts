import { CreateOpsEvaluatorRequestBody } from './CreateOpsEvaluatorRequestBody';


export class CreateOpsEvaluatorRequest {
    public body?: CreateOpsEvaluatorRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateOpsEvaluatorRequestBody): CreateOpsEvaluatorRequest {
        this['body'] = body;
        return this;
    }
}