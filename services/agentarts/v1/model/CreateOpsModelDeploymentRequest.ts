import { CreateOpsModelDeploymentRequestBody } from './CreateOpsModelDeploymentRequestBody';


export class CreateOpsModelDeploymentRequest {
    public body?: CreateOpsModelDeploymentRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateOpsModelDeploymentRequestBody): CreateOpsModelDeploymentRequest {
        this['body'] = body;
        return this;
    }
}