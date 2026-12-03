import { BatchDeleteCoreManagedAgentTagsRequestBody } from './BatchDeleteCoreManagedAgentTagsRequestBody';


export class BatchDeleteCoreManagedAgentTagsRequest {
    private 'agent_id'?: string;
    public body?: BatchDeleteCoreManagedAgentTagsRequestBody;
    public constructor(agentId?: string) { 
        this['agent_id'] = agentId;
    }
    public withAgentId(agentId: string): BatchDeleteCoreManagedAgentTagsRequest {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withBody(body: BatchDeleteCoreManagedAgentTagsRequestBody): BatchDeleteCoreManagedAgentTagsRequest {
        this['body'] = body;
        return this;
    }
}