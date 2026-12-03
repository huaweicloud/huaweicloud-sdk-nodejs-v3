import { UpdateOpsAgentTuningTaskRequestBody } from './UpdateOpsAgentTuningTaskRequestBody';


export class UpdateOpsAgentTuningTaskRequest {
    private 'agent_tuning_task_id'?: string;
    public body?: UpdateOpsAgentTuningTaskRequestBody;
    public constructor(agentTuningTaskId?: string) { 
        this['agent_tuning_task_id'] = agentTuningTaskId;
    }
    public withAgentTuningTaskId(agentTuningTaskId: string): UpdateOpsAgentTuningTaskRequest {
        this['agent_tuning_task_id'] = agentTuningTaskId;
        return this;
    }
    public set agentTuningTaskId(agentTuningTaskId: string  | undefined) {
        this['agent_tuning_task_id'] = agentTuningTaskId;
    }
    public get agentTuningTaskId(): string | undefined {
        return this['agent_tuning_task_id'];
    }
    public withBody(body: UpdateOpsAgentTuningTaskRequestBody): UpdateOpsAgentTuningTaskRequest {
        this['body'] = body;
        return this;
    }
}