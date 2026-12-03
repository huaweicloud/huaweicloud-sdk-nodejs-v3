import { ShowCoreEnvironmentNumsByTagsRequestBody } from './ShowCoreEnvironmentNumsByTagsRequestBody';


export class ShowCoreEnvironmentNumsByTagsRequest {
    public body?: ShowCoreEnvironmentNumsByTagsRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowCoreEnvironmentNumsByTagsRequestBody): ShowCoreEnvironmentNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}