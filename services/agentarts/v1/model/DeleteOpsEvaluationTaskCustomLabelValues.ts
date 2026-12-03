

export class DeleteOpsEvaluationTaskCustomLabelValues {
    private 'item_id'?: string;
    private 'tag_id'?: string;
    public constructor(itemId?: string, tagId?: string) { 
        this['item_id'] = itemId;
        this['tag_id'] = tagId;
    }
    public withItemId(itemId: string): DeleteOpsEvaluationTaskCustomLabelValues {
        this['item_id'] = itemId;
        return this;
    }
    public set itemId(itemId: string  | undefined) {
        this['item_id'] = itemId;
    }
    public get itemId(): string | undefined {
        return this['item_id'];
    }
    public withTagId(tagId: string): DeleteOpsEvaluationTaskCustomLabelValues {
        this['tag_id'] = tagId;
        return this;
    }
    public set tagId(tagId: string  | undefined) {
        this['tag_id'] = tagId;
    }
    public get tagId(): string | undefined {
        return this['tag_id'];
    }
}