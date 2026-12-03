

export class ShowOpsLabelRequest {
    private 'label_id'?: string;
    public constructor(labelId?: string) { 
        this['label_id'] = labelId;
    }
    public withLabelId(labelId: string): ShowOpsLabelRequest {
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