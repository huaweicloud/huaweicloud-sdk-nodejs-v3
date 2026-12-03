

export class ShowOpsQuotaRequest {
    private 'task_type'?: string;
    public constructor() { 
    }
    public withTaskType(taskType: string): ShowOpsQuotaRequest {
        this['task_type'] = taskType;
        return this;
    }
    public set taskType(taskType: string  | undefined) {
        this['task_type'] = taskType;
    }
    public get taskType(): string | undefined {
        return this['task_type'];
    }
}