import { ShowCoreCodeInterpreterNumsByTagsRequestBody } from './ShowCoreCodeInterpreterNumsByTagsRequestBody';


export class ShowCoreCodeInterpreterNumsByTagsRequest {
    public body?: ShowCoreCodeInterpreterNumsByTagsRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowCoreCodeInterpreterNumsByTagsRequestBody): ShowCoreCodeInterpreterNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}