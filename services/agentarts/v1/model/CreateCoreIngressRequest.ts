import { CreateIngressRequestBody } from './CreateIngressRequestBody';


export class CreateCoreIngressRequest {
    public body?: CreateIngressRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateIngressRequestBody): CreateCoreIngressRequest {
        this['body'] = body;
        return this;
    }
}