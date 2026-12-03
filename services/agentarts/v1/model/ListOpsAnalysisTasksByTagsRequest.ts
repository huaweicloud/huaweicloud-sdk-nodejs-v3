import { ListOpsAnalysisTasksByTagsRequestBody } from './ListOpsAnalysisTasksByTagsRequestBody';


export class ListOpsAnalysisTasksByTagsRequest {
    public offset?: number;
    public limit?: number;
    public body?: ListOpsAnalysisTasksByTagsRequestBody;
    public constructor() { 
    }
    public withOffset(offset: number): ListOpsAnalysisTasksByTagsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsAnalysisTasksByTagsRequest {
        this['limit'] = limit;
        return this;
    }
    public withBody(body: ListOpsAnalysisTasksByTagsRequestBody): ListOpsAnalysisTasksByTagsRequest {
        this['body'] = body;
        return this;
    }
}