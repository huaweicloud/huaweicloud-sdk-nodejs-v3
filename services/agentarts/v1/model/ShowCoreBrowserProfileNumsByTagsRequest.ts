import { ShowCoreBrowserProfileNumsByTagsRequestBody } from './ShowCoreBrowserProfileNumsByTagsRequestBody';


export class ShowCoreBrowserProfileNumsByTagsRequest {
    public body?: ShowCoreBrowserProfileNumsByTagsRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowCoreBrowserProfileNumsByTagsRequestBody): ShowCoreBrowserProfileNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}