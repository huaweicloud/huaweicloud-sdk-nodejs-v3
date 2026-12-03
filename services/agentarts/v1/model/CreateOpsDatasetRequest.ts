import { CreateOpsDatasetRequestBody } from './CreateOpsDatasetRequestBody';


export class CreateOpsDatasetRequest {
    public body?: CreateOpsDatasetRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateOpsDatasetRequestBody): CreateOpsDatasetRequest {
        this['body'] = body;
        return this;
    }
}