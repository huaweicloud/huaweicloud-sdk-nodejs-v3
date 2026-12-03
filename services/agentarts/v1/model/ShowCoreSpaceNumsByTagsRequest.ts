import { ShowCoreSpaceNumsByTagsRequestBody } from './ShowCoreSpaceNumsByTagsRequestBody';


export class ShowCoreSpaceNumsByTagsRequest {
    public body?: ShowCoreSpaceNumsByTagsRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowCoreSpaceNumsByTagsRequestBody): ShowCoreSpaceNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}