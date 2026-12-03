

export class AddOpsEvaluationTaskCustomLabelsRequestBody {
    private 'tag_id'?: string;
    private 'tag_type'?: string;
    public constructor(tagId?: string, tagType?: string) { 
        this['tag_id'] = tagId;
        this['tag_type'] = tagType;
    }
    public withTagId(tagId: string): AddOpsEvaluationTaskCustomLabelsRequestBody {
        this['tag_id'] = tagId;
        return this;
    }
    public set tagId(tagId: string  | undefined) {
        this['tag_id'] = tagId;
    }
    public get tagId(): string | undefined {
        return this['tag_id'];
    }
    public withTagType(tagType: string): AddOpsEvaluationTaskCustomLabelsRequestBody {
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