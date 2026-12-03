import { CreateCoreCodeInterpreterRequestBody } from './CreateCoreCodeInterpreterRequestBody';


export class CreateCoreCodeInterpreterRequest {
    public body?: CreateCoreCodeInterpreterRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateCoreCodeInterpreterRequestBody): CreateCoreCodeInterpreterRequest {
        this['body'] = body;
        return this;
    }
}