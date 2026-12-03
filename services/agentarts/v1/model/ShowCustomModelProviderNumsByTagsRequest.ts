import { ShowCustomModelProviderNumsByTagsRequestBody } from './ShowCustomModelProviderNumsByTagsRequestBody';


export class ShowCustomModelProviderNumsByTagsRequest {
    public body?: ShowCustomModelProviderNumsByTagsRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowCustomModelProviderNumsByTagsRequestBody): ShowCustomModelProviderNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}