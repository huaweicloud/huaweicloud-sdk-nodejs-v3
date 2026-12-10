import { CreateAgentRequestBody } from './CreateAgentRequestBody';


export class CreateCoreAgentRequest {
    public body?: CreateAgentRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateAgentRequestBody): CreateCoreAgentRequest {
        this['body'] = body;
        return this;
    }
}