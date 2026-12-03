

export class UpdateOpsEvaluationTaskCustomLabelValuesRequestBody {
    private 'tag_id'?: string;
    private 'item_id'?: string;
    private 'annotated_value'?: string;
    private 'tag_type'?: string;
    public constructor(tagId?: string, itemId?: string, annotatedValue?: string, tagType?: string) { 
        this['tag_id'] = tagId;
        this['item_id'] = itemId;
        this['annotated_value'] = annotatedValue;
        this['tag_type'] = tagType;
    }
    public withTagId(tagId: string): UpdateOpsEvaluationTaskCustomLabelValuesRequestBody {
        this['tag_id'] = tagId;
        return this;
    }
    public set tagId(tagId: string  | undefined) {
        this['tag_id'] = tagId;
    }
    public get tagId(): string | undefined {
        return this['tag_id'];
    }
    public withItemId(itemId: string): UpdateOpsEvaluationTaskCustomLabelValuesRequestBody {
        this['item_id'] = itemId;
        return this;
    }
    public set itemId(itemId: string  | undefined) {
        this['item_id'] = itemId;
    }
    public get itemId(): string | undefined {
        return this['item_id'];
    }
    public withAnnotatedValue(annotatedValue: string): UpdateOpsEvaluationTaskCustomLabelValuesRequestBody {
        this['annotated_value'] = annotatedValue;
        return this;
    }
    public set annotatedValue(annotatedValue: string  | undefined) {
        this['annotated_value'] = annotatedValue;
    }
    public get annotatedValue(): string | undefined {
        return this['annotated_value'];
    }
    public withTagType(tagType: string): UpdateOpsEvaluationTaskCustomLabelValuesRequestBody {
        this['tag_type'] = tagType;
        return this;
    }
    public set tagType(tagType: string  | undefined) {
        this['tag_type'] = tagType;
    }
    public get tagType(): string | undefined {
        return this['tag_type'];
    }
}