import { OpsQueryResourceInstancesFilterRequestBody } from './OpsQueryResourceInstancesFilterRequestBody';


export class ShowOpsEvaluationTaskNumsByTagsRequest {
    public body?: OpsQueryResourceInstancesFilterRequestBody;
    public constructor() { 
    }
    public withBody(body: OpsQueryResourceInstancesFilterRequestBody): ShowOpsEvaluationTaskNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}