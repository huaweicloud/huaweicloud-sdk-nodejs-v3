import { ShowCoreRuntimeEndpointsNumsByTagsRequestBody } from './ShowCoreRuntimeEndpointsNumsByTagsRequestBody';


export class ShowCoreRuntimeEndpointNumsByTagsRequest {
    public body?: ShowCoreRuntimeEndpointsNumsByTagsRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowCoreRuntimeEndpointsNumsByTagsRequestBody): ShowCoreRuntimeEndpointNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}