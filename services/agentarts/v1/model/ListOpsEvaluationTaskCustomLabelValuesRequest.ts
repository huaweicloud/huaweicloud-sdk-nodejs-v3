

export class ListOpsEvaluationTaskCustomLabelValuesRequest {
    private 'task_id'?: string;
    private 'tag_id'?: string;
    private 'item_id'?: string;
    public offset?: number;
    public limit?: number;
    public constructor(taskId?: string) { 
        this['task_id'] = taskId;
    }
    public withTaskId(taskId: string): ListOpsEvaluationTaskCustomLabelValuesRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withTagId(tagId: string): ListOpsEvaluationTaskCustomLabelValuesRequest {
        this['tag_id'] = tagId;
        return this;
    }
    public set tagId(tagId: string  | undefined) {
        this['tag_id'] = tagId;
    }
    public get tagId(): string | undefined {
        return this['tag_id'];
    }
    public withItemId(itemId: string): ListOpsEvaluationTaskCustomLabelValuesRequest {
        this['item_id'] = itemId;
        return this;
    }
    public set itemId(itemId: string  | undefined) {
        this['item_id'] = itemId;
    }
    public get itemId(): string | undefined {
        return this['item_id'];
    }
    public withOffset(offset: number): ListOpsEvaluationTaskCustomLabelValuesRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListOpsEvaluationTaskCustomLabelValuesRequest {
        this['limit'] = limit;
        return this;
    }
}