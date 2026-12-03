

export class OpsTaskCustomLabelValue {
    public id?: string;
    private 'task_id'?: string;
    private 'account_id'?: string;
    private 'tag_id'?: string;
    private 'tag_type'?: string;
    private 'item_id'?: string;
    private 'annotated_value'?: string;
    private 'create_at'?: Date;
    private 'update_at'?: Date;
    private 'is_delete'?: boolean;
    public constructor() { 
    }
    public withId(id: string): OpsTaskCustomLabelValue {
        this['id'] = id;
        return this;
    }
    public withTaskId(taskId: string): OpsTaskCustomLabelValue {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withAccountId(accountId: string): OpsTaskCustomLabelValue {
        this['account_id'] = accountId;
        return this;
    }
    public set accountId(accountId: string  | undefined) {
        this['account_id'] = accountId;
    }
    public get accountId(): string | undefined {
        return this['account_id'];
    }
    public withTagId(tagId: string): OpsTaskCustomLabelValue {
        this['tag_id'] = tagId;
        return this;
    }
    public set tagId(tagId: string  | undefined) {
        this['tag_id'] = tagId;
    }
    public get tagId(): string | undefined {
        return this['tag_id'];
    }
    public withTagType(tagType: string): OpsTaskCustomLabelValue {
        this['tag_type'] = tagType;
        return this;
    }
    public set tagType(tagType: string  | undefined) {
        this['tag_type'] = tagType;
    }
    public get tagType(): string | undefined {
        return this['tag_type'];
    }
    public withItemId(itemId: string): OpsTaskCustomLabelValue {
        this['item_id'] = itemId;
        return this;
    }
    public set itemId(itemId: string  | undefined) {
        this['item_id'] = itemId;
    }
    public get itemId(): string | undefined {
        return this['item_id'];
    }
    public withAnnotatedValue(annotatedValue: string): OpsTaskCustomLabelValue {
        this['annotated_value'] = annotatedValue;
        return this;
    }
    public set annotatedValue(annotatedValue: string  | undefined) {
        this['annotated_value'] = annotatedValue;
    }
    public get annotatedValue(): string | undefined {
        return this['annotated_value'];
    }
    public withCreateAt(createAt: Date): OpsTaskCustomLabelValue {
        this['create_at'] = createAt;
        return this;
    }
    public set createAt(createAt: Date  | undefined) {
        this['create_at'] = createAt;
    }
    public get createAt(): Date | undefined {
        return this['create_at'];
    }
    public withUpdateAt(updateAt: Date): OpsTaskCustomLabelValue {
        this['update_at'] = updateAt;
        return this;
    }
    public set updateAt(updateAt: Date  | undefined) {
        this['update_at'] = updateAt;
    }
    public get updateAt(): Date | undefined {
        return this['update_at'];
    }
    public withIsDelete(isDelete: boolean): OpsTaskCustomLabelValue {
        this['is_delete'] = isDelete;
        return this;
    }
    public set isDelete(isDelete: boolean  | undefined) {
        this['is_delete'] = isDelete;
    }
    public get isDelete(): boolean | undefined {
        return this['is_delete'];
    }
}