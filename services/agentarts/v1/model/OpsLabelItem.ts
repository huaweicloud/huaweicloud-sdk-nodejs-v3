import { OpsLabelValueItem } from './OpsLabelValueItem';


export class OpsLabelItem {
    private 'label_id'?: string;
    private 'creator_id'?: string;
    public creator?: string;
    public name?: string;
    private 'content_type'?: string;
    public description?: string;
    public enums?: Array<OpsLabelValueItem>;
    public constructor() { 
    }
    public withLabelId(labelId: string): OpsLabelItem {
        this['label_id'] = labelId;
        return this;
    }
    public set labelId(labelId: string  | undefined) {
        this['label_id'] = labelId;
    }
    public get labelId(): string | undefined {
        return this['label_id'];
    }
    public withCreatorId(creatorId: string): OpsLabelItem {
        this['creator_id'] = creatorId;
        return this;
    }
    public set creatorId(creatorId: string  | undefined) {
        this['creator_id'] = creatorId;
    }
    public get creatorId(): string | undefined {
        return this['creator_id'];
    }
    public withCreator(creator: string): OpsLabelItem {
        this['creator'] = creator;
        return this;
    }
    public withName(name: string): OpsLabelItem {
        this['name'] = name;
        return this;
    }
    public withContentType(contentType: string): OpsLabelItem {
        this['content_type'] = contentType;
        return this;
    }
    public set contentType(contentType: string  | undefined) {
        this['content_type'] = contentType;
    }
    public get contentType(): string | undefined {
        return this['content_type'];
    }
    public withDescription(description: string): OpsLabelItem {
        this['description'] = description;
        return this;
    }
    public withEnums(enums: Array<OpsLabelValueItem>): OpsLabelItem {
        this['enums'] = enums;
        return this;
    }
}