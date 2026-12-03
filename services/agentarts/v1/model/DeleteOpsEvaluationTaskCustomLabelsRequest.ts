

export class DeleteOpsEvaluationTaskCustomLabelsRequest {
    private 'task_id'?: string;
    private 'label_id'?: string;
    public constructor(taskId?: string, labelId?: string) { 
        this['task_id'] = taskId;
        this['label_id'] = labelId;
    }
    public withTaskId(taskId: string): DeleteOpsEvaluationTaskCustomLabelsRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withLabelId(labelId: string): DeleteOpsEvaluationTaskCustomLabelsRequest {
        this['label_id'] = labelId;
        return this;
    }
    public set labelId(labelId: string  | undefined) {
        this['label_id'] = labelId;
    }
    public get labelId(): string | undefined {
        return this['label_id'];
    }
}