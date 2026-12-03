import { CreateOpsAnalysisTaskRequestBody } from './CreateOpsAnalysisTaskRequestBody';


export class CreateOpsAnalysisTaskRequest {
    public body?: CreateOpsAnalysisTaskRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateOpsAnalysisTaskRequestBody): CreateOpsAnalysisTaskRequest {
        this['body'] = body;
        return this;
    }
}