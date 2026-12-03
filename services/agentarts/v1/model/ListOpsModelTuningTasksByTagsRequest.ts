import { ListOpsModelTuningTasksByTagsRequestBody } from './ListOpsModelTuningTasksByTagsRequestBody';


export class ListOpsModelTuningTasksByTagsRequest {
    public offset?: number;
    public limit?: number;
    public body?: ListOpsModelTuningTasksByTagsRequestBody;
    public constructor() { 
    }
    public withOffset(offset: number): ListOpsModelTuningTasksByTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsModelTuningTasksByTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withBody(body: ListOpsModelTuningTasksByTagsRequestBody): ListOpsModelTuningTasksByTagsRequest {
        this['body'] = body;
        return this;
    }
}