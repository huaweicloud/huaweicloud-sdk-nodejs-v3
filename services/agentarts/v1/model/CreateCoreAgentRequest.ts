import { CreateCoreAgentRequestBody } from './CreateCoreAgentRequestBody';


export class CreateCoreAgentRequest {
    public body?: CreateCoreAgentRequestBody;
    public constructor() { 
    }
    public withBody(body: CreateCoreAgentRequestBody): CreateCoreAgentRequest {
        this['body'] = body;
        return this;
    }
}