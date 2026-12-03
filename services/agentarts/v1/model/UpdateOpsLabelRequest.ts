import { UpdateOpsLabelRequestBody } from './UpdateOpsLabelRequestBody';


export class UpdateOpsLabelRequest {
    private 'label_id'?: string;
    public body?: UpdateOpsLabelRequestBody;
    public constructor(labelId?: string) { 
        this['label_id'] = labelId;
    }
    public withLabelId(labelId: string): UpdateOpsLabelRequest {
        this['label_id'] = labelId;
        return this;
    }
    public set labelId(labelId: string  | undefined) {
        this['label_id'] = labelId;
    }
    public get labelId(): string | undefined {
        return this['label_id'];
    }
    public withBody(body: UpdateOpsLabelRequestBody): UpdateOpsLabelRequest {
        this['body'] = body;
        return this;
    }
}