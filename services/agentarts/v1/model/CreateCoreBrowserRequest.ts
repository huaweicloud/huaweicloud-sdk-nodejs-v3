import { CreateCoreBrowserRequestBody } from './CreateCoreBrowserRequestBody';


export class CreateCoreBrowserRequest {
    public body?: CreateCoreBrowserRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateCoreBrowserRequestBody): CreateCoreBrowserRequest {
        this['body'] = body;
        return this;
    }
}