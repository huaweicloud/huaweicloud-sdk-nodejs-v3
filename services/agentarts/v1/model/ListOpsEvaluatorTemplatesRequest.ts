import { ListOpsEvaluatorTemplatesRequestBody } from './ListOpsEvaluatorTemplatesRequestBody';


export class ListOpsEvaluatorTemplatesRequest {
    public body?: ListOpsEvaluatorTemplatesRequestBody;
    public constructor() { 
    }
    public withBody(body: ListOpsEvaluatorTemplatesRequestBody): ListOpsEvaluatorTemplatesRequest {
        this['body'] = body;
        return this;
    }
}