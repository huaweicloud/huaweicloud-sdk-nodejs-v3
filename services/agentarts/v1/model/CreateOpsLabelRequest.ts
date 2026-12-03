import { CreateOpsLabelRequestBody } from './CreateOpsLabelRequestBody';


export class CreateOpsLabelRequest {
    public body?: CreateOpsLabelRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateOpsLabelRequestBody): CreateOpsLabelRequest {
        this['body'] = body;
        return this;
    }
}