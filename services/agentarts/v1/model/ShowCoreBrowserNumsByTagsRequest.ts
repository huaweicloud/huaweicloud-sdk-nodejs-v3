import { ShowCoreBrowserNumsByTagsRequestBody } from './ShowCoreBrowserNumsByTagsRequestBody';


export class ShowCoreBrowserNumsByTagsRequest {
    public body?: ShowCoreBrowserNumsByTagsRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowCoreBrowserNumsByTagsRequestBody): ShowCoreBrowserNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}