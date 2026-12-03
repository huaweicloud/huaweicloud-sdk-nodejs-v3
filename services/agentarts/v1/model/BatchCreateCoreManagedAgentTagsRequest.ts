import { BatchCreateCoreManagedAgentTagsRequestBody } from './BatchCreateCoreManagedAgentTagsRequestBody';


export class BatchCreateCoreManagedAgentTagsRequest {
    private 'agent_id'?: string;
    public body?: BatchCreateCoreManagedAgentTagsRequestBody;
    public constructor(agentId?: string) { 
        this['agent_id'] = agentId;
    }
    public withAgentId(agentId: string): BatchCreateCoreManagedAgentTagsRequest {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withBody(body: BatchCreateCoreManagedAgentTagsRequestBody): BatchCreateCoreManagedAgentTagsRequest {
        this['body'] = body;
        return this;
    }
}