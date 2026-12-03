import { ShowOpsAgentTuningTaskNumsByTagsRequestBody } from './ShowOpsAgentTuningTaskNumsByTagsRequestBody';


export class ShowOpsAgentTuningTaskNumsByTagsRequest {
    public body?: ShowOpsAgentTuningTaskNumsByTagsRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowOpsAgentTuningTaskNumsByTagsRequestBody): ShowOpsAgentTuningTaskNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}