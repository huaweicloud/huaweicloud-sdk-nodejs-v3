import { CreateCoreEnvironmentRequestBody } from './CreateCoreEnvironmentRequestBody';


export class CreateCoreEnvironmentRequest {
    public body?: CreateCoreEnvironmentRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateCoreEnvironmentRequestBody): CreateCoreEnvironmentRequest {
        this['body'] = body;
        return this;
    }
}