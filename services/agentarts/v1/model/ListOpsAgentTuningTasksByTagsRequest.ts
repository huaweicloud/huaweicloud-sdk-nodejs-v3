import { ListOpsAgentTuningTasksByTagsRequestBody } from './ListOpsAgentTuningTasksByTagsRequestBody';


export class ListOpsAgentTuningTasksByTagsRequest {
    public offset?: number;
    public limit?: number;
    public body?: ListOpsAgentTuningTasksByTagsRequestBody;
    public constructor() { 
    }
    public withOffset(offset: number): ListOpsAgentTuningTasksByTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsAgentTuningTasksByTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withBody(body: ListOpsAgentTuningTasksByTagsRequestBody): ListOpsAgentTuningTasksByTagsRequest {
        this['body'] = body;
        return this;
    }
}