import { OpsQueryResourceInstancesFilterRequestBody } from './OpsQueryResourceInstancesFilterRequestBody';


export class ListOpsEvaluationTasksByTagsRequest {
    public body?: OpsQueryResourceInstancesFilterRequestBody;
    public constructor() { 
    }
    public withBody(body: OpsQueryResourceInstancesFilterRequestBody): ListOpsEvaluationTasksByTagsRequest {
        this['body'] = body;
        return this;
    }
}