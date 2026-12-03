import { CreateModelProxyRequestBody } from './CreateModelProxyRequestBody';


export class CreateModelProxyRequest {
    public body?: CreateModelProxyRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateModelProxyRequestBody): CreateModelProxyRequest {
        this['body'] = body;
        return this;
    }
}