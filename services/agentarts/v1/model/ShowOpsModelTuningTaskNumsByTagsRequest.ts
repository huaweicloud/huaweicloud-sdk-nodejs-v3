import { ShowOpsModelTuningTaskNumsByTagsRequestBody } from './ShowOpsModelTuningTaskNumsByTagsRequestBody';


export class ShowOpsModelTuningTaskNumsByTagsRequest {
    public body?: ShowOpsModelTuningTaskNumsByTagsRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowOpsModelTuningTaskNumsByTagsRequestBody): ShowOpsModelTuningTaskNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}