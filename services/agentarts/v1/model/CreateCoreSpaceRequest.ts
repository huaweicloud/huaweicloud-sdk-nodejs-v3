import { CreateCoreSpaceRequestBody } from './CreateCoreSpaceRequestBody';


export class CreateCoreSpaceRequest {
    public body?: CreateCoreSpaceRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateCoreSpaceRequestBody): CreateCoreSpaceRequest {
        this['body'] = body;
        return this;
    }
}