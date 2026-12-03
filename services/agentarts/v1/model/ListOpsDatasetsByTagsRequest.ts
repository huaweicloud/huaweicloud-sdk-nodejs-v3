import { OpsQueryResourceInstancesFilterRequestBody } from './OpsQueryResourceInstancesFilterRequestBody';


export class ListOpsDatasetsByTagsRequest {
    public body?: OpsQueryResourceInstancesFilterRequestBody;
    public constructor() { 
    }
    public withBody(body: OpsQueryResourceInstancesFilterRequestBody): ListOpsDatasetsByTagsRequest {
        this['body'] = body;
        return this;
    }
}