import { UpdateCoreAgentProjectTaskStatusRequestBody } from './UpdateCoreAgentProjectTaskStatusRequestBody';


export class UpdateCoreAgentProjectTaskStatusRequest {
    private 'agent_project_id'?: string;
    private 'task_id'?: string;
    public body?: UpdateCoreAgentProjectTaskStatusRequestBody;
    public constructor(agentProjectId?: string, taskId?: string) { 
        this['agent_project_id'] = agentProjectId;
        this['task_id'] = taskId;
    }
    public withAgentProjectId(agentProjectId: string): UpdateCoreAgentProjectTaskStatusRequest {
        this['agent_project_id'] = agentProjectId;
        return this;
    }
    public set agentProjectId(agentProjectId: string  | undefined) {
        this['agent_project_id'] = agentProjectId;
    }
    public get agentProjectId(): string | undefined {
        return this['agent_project_id'];
    }
    public withTaskId(taskId: string): UpdateCoreAgentProjectTaskStatusRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withBody(body: UpdateCoreAgentProjectTaskStatusRequestBody): UpdateCoreAgentProjectTaskStatusRequest {
        this['body'] = body;
        return this;
    }
}