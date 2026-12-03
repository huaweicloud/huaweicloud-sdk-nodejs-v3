import { BatchDeleteOpsAgentTuningTaskTagsRequestBody } from './BatchDeleteOpsAgentTuningTaskTagsRequestBody';


export class BatchDeleteOpsAgentTuningTaskTagsRequest {
    private 'agent_tuning_task_id'?: string;
    public body?: BatchDeleteOpsAgentTuningTaskTagsRequestBody;
    public constructor(agentTuningTaskId?: string) { 
        this['agent_tuning_task_id'] = agentTuningTaskId;
    }
    public withAgentTuningTaskId(agentTuningTaskId: string): BatchDeleteOpsAgentTuningTaskTagsRequest {
        this['agent_tuning_task_id'] = agentTuningTaskId;
        return this;
    }
    public set agentTuningTaskId(agentTuningTaskId: string  | undefined) {
        this['agent_tuning_task_id'] = agentTuningTaskId;
    }
    public get agentTuningTaskId(): string | undefined {
        return this['agent_tuning_task_id'];
    }
    public withBody(body: BatchDeleteOpsAgentTuningTaskTagsRequestBody): BatchDeleteOpsAgentTuningTaskTagsRequest {
        this['body'] = body;
        return this;
    }
}