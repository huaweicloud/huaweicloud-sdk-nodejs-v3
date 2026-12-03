import { OpsQueryResourceInstancesFilterRequestBody } from './OpsQueryResourceInstancesFilterRequestBody';


export class ListOpsEvaluatorsByTagsRequest {
    public body?: OpsQueryResourceInstancesFilterRequestBody;
    public constructor() { 
    }
    public withBody(body: OpsQueryResourceInstancesFilterRequestBody): ListOpsEvaluatorsByTagsRequest {
        this['body'] = body;
        return this;
    }
}