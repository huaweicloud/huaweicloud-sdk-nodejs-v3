import { ListOpsEvaluatorsRequestBody } from './ListOpsEvaluatorsRequestBody';


export class ListOpsEvaluatorsRequest {
    public body?: ListOpsEvaluatorsRequestBody;
    public constructor() { 
    }
    public withBody(body: ListOpsEvaluatorsRequestBody): ListOpsEvaluatorsRequest {
        this['body'] = body;
        return this;
    }
}