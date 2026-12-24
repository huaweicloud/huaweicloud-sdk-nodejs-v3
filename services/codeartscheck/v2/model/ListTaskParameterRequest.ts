import { ConfigTaskParameterBody } from './ConfigTaskParameterBody';


export class ListTaskParameterRequest {
    private 'X-Language'?: string;
    private 'project_id'?: string;
    private 'task_id'?: string;
    public body?: ConfigTaskParameterBody;
    public constructor(projectId?: string, taskId?: string) { 
        this['project_id'] = projectId;
        this['task_id'] = taskId;
    }
    public withXLanguage(xLanguage: string): ListTaskParameterRequest {
        this['X-Language'] = xLanguage;
        return this;
    }
    public set xLanguage(xLanguage: string  | undefined) {
        this['X-Language'] = xLanguage;
    }
    public get xLanguage(): string | undefined {
        return this['X-Language'];
    }
    public withProjectId(projectId: string): ListTaskParameterRequest {
        this['project_id'] = projectId;
        return this;
    }
    public set projectId(projectId: string  | undefined) {
        this['project_id'] = projectId;
    }
    public get projectId(): string | undefined {
        return this['project_id'];
    }
    public withTaskId(taskId: string): ListTaskParameterRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withBody(body: ConfigTaskParameterBody): ListTaskParameterRequest {
        this['body'] = body;
        return this;
    }
}