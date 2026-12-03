

export class OpsLabelValueItem {
    public id?: string;
    private 'tag_value_name'?: string;
    public status?: OpsLabelValueItemStatusEnum | string;
    public color?: string;
    public order?: number;
    public constructor(tagValueName?: string) { 
        this['tag_value_name'] = tagValueName;
    }
    public withId(id: string): OpsLabelValueItem {
        this['id'] = id;
        return this;
    }
    public withTagValueName(tagValueName: string): OpsLabelValueItem {
        this['tag_value_name'] = tagValueName;
        return this;
    }
    public set tagValueName(tagValueName: string  | undefined) {
        this['tag_value_name'] = tagValueName;
    }
    public get tagValueName(): string | undefined {
        return this['tag_value_name'];
    }
    public withStatus(status: OpsLabelValueItemStatusEnum | string): OpsLabelValueItem {
        this['status'] = status;
        return this;
    }
    public withColor(color: string): OpsLabelValueItem {
        this['color'] = color;
        return this;
    }
    public withOrder(order: number): OpsLabelValueItem {
        this['order'] = order;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsLabelValueItemStatusEnum {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE'
}
