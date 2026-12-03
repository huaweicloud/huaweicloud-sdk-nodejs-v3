import { ShowCoreManagedAgentNumsByTagsRequestBody } from './ShowCoreManagedAgentNumsByTagsRequestBody';


export class ShowCoreManagedAgentNumsByTagsRequest {
    public body?: ShowCoreManagedAgentNumsByTagsRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowCoreManagedAgentNumsByTagsRequestBody): ShowCoreManagedAgentNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}