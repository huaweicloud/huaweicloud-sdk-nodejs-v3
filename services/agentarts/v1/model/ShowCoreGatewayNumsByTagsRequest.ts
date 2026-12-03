import { ShowCoreGatewayNumsByTagsRequestBody } from './ShowCoreGatewayNumsByTagsRequestBody';


export class ShowCoreGatewayNumsByTagsRequest {
    public body?: ShowCoreGatewayNumsByTagsRequestBody;
    public constructor() { 
    }
    public withBody(body: ShowCoreGatewayNumsByTagsRequestBody): ShowCoreGatewayNumsByTagsRequest {
        this['body'] = body;
        return this;
    }
}