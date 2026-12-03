import { CreateCustomModelProviderRequestBody } from './CreateCustomModelProviderRequestBody';


export class CreateCustomModelProviderRequest {
    public body?: CreateCustomModelProviderRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateCustomModelProviderRequestBody): CreateCustomModelProviderRequest {
        this['body'] = body;
        return this;
    }
}