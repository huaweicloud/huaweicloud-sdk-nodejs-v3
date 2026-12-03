import { CreateCoreBrowserProfileRequestBody } from './CreateCoreBrowserProfileRequestBody';


export class CreateCoreBrowserProfileRequest {
    public body?: CreateCoreBrowserProfileRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateCoreBrowserProfileRequestBody): CreateCoreBrowserProfileRequest {
        this['body'] = body;
        return this;
    }
}