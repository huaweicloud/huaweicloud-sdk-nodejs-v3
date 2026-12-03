import { CreateOpsAgentTuningTaskRequestBody } from './CreateOpsAgentTuningTaskRequestBody';


export class CreateOpsAgentTuningTaskRequest {
    public body?: CreateOpsAgentTuningTaskRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateOpsAgentTuningTaskRequestBody): CreateOpsAgentTuningTaskRequest {
        this['body'] = body;
        return this;
    }
}