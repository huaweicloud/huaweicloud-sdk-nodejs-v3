import { CreateCoreRuntimeRequestBody } from './CreateCoreRuntimeRequestBody';


export class CreateCoreRuntimeRequest {
    public body?: CreateCoreRuntimeRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateCoreRuntimeRequestBody): CreateCoreRuntimeRequest {
        this['body'] = body;
        return this;
    }
}