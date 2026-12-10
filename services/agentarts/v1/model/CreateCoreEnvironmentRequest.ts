import { CreateEnvironmentRequestBody } from './CreateEnvironmentRequestBody';


export class CreateCoreEnvironmentRequest {
    public body?: CreateEnvironmentRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateEnvironmentRequestBody): CreateCoreEnvironmentRequest {
        this['body'] = body;
        return this;
    }
}