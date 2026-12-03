import { OpsQueryResourceInstancesFilterRequestBody } from './OpsQueryResourceInstancesFilterRequestBody';


export class ShowOpsEvaluatorNumsByTagsRequest {
    public body?: OpsQueryResourceInstancesFilterRequestBody;
    public constructor() { 
    }
    public withBody(body: OpsQueryResourceInstancesFilterRequestBody): ShowOpsEvaluatorNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}