import { CreateOpsModelTuningTaskRequestBody } from './CreateOpsModelTuningTaskRequestBody';


export class CreateOpsModelTuningTaskRequest {
    public body?: CreateOpsModelTuningTaskRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateOpsModelTuningTaskRequestBody): CreateOpsModelTuningTaskRequest {
        this['body'] = body;
        return this;
    }
}