import { CreateAssistAuthMethodConfigRequestBody } from './CreateAssistAuthMethodConfigRequestBody';


export class CreateAssistAuthMethodConfigRequest {
    public body?: CreateAssistAuthMethodConfigRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateAssistAuthMethodConfigRequestBody): CreateAssistAuthMethodConfigRequest {
        this['body'] = body;
        return this;
    }
}