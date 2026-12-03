import { CreateOpsAgentObservationRequestBody } from './CreateOpsAgentObservationRequestBody';


export class CreateOpsAgentObservationRequest {
    public body?: CreateOpsAgentObservationRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateOpsAgentObservationRequestBody): CreateOpsAgentObservationRequest {
        this['body'] = body;
        return this;
    }
}