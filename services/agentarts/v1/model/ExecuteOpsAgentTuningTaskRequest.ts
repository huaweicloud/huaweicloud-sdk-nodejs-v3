

export class ExecuteOpsAgentTuningTaskRequest {
    private 'agent_tuning_task_id'?: string;
    public constructor(agentTuningTaskId?: string) { 
        this['agent_tuning_task_id'] = agentTuningTaskId;
    }
    public withAgentTuningTaskId(agentTuningTaskId: string): ExecuteOpsAgentTuningTaskRequest {
        this['agent_tuning_task_id'] = agentTuningTaskId;
        return this;
    }
    public set agentTuningTaskId(agentTuningTaskId: string  | undefined) {
        this['agent_tuning_task_id'] = agentTuningTaskId;
    }
    public get agentTuningTaskId(): string | undefined {
        return this['agent_tuning_task_id'];
    }
}