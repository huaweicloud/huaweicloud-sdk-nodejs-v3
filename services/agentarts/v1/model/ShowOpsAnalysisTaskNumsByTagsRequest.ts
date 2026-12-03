import { ShowOpsAnalysisTaskNumsByTagsRequestBody } from './ShowOpsAnalysisTaskNumsByTagsRequestBody';


export class ShowOpsAnalysisTaskNumsByTagsRequest {
    public body?: ShowOpsAnalysisTaskNumsByTagsRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowOpsAnalysisTaskNumsByTagsRequestBody): ShowOpsAnalysisTaskNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}