import { ShowCoreRuntimesNumsByTagsRequestBody } from './ShowCoreRuntimesNumsByTagsRequestBody';


export class ShowCoreRuntimeNumsByTagsRequest {
    public body?: ShowCoreRuntimesNumsByTagsRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowCoreRuntimesNumsByTagsRequestBody): ShowCoreRuntimeNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}