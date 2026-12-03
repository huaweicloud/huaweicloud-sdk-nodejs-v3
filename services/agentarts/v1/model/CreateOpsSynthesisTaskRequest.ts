import { CreateOpsSynthesisTaskRequestBody } from './CreateOpsSynthesisTaskRequestBody';


export class CreateOpsSynthesisTaskRequest {
    public body?: CreateOpsSynthesisTaskRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateOpsSynthesisTaskRequestBody): CreateOpsSynthesisTaskRequest {
        this['body'] = body;
        return this;
    }
}