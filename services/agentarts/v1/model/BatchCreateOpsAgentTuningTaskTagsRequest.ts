import { BatchCreateOpsAgentTuningTaskTagsRequestBody } from './BatchCreateOpsAgentTuningTaskTagsRequestBody';


export class BatchCreateOpsAgentTuningTaskTagsRequest {
    private 'agent_tuning_task_id'?: string;
    public body?: BatchCreateOpsAgentTuningTaskTagsRequestBody;
    public constructor(agentTuningTaskId?: string) { 
        this['agent_tuning_task_id'] = agentTuningTaskId;
    }
    public withAgentTuningTaskId(agentTuningTaskId: string): BatchCreateOpsAgentTuningTaskTagsRequest {
        this['agent_tuning_task_id'] = agentTuningTaskId;
        return this;
    }
    public set agentTuningTaskId(agentTuningTaskId: string  | undefined) {
        this['agent_tuning_task_id'] = agentTuningTaskId;
    }
    public get agentTuningTaskId(): string | undefined {
        return this['agent_tuning_task_id'];
    }
    public withBody(body: BatchCreateOpsAgentTuningTaskTagsRequestBody): BatchCreateOpsAgentTuningTaskTagsRequest {
        this['body'] = body;
        return this;
    }
}