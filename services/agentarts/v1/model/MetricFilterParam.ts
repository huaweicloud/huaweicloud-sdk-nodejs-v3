

export class MetricFilterParam {
    private 'label_name'?: string;
    private 'label_value'?: string;
    public operator?: string;
    public constructor() { 
    }
    public withLabelName(labelName: string): MetricFilterParam {
        this['label_name'] = labelName;
        return this;
    }
    public set labelName(labelName: string  | undefined) {
        this['label_name'] = labelName;
    }
    public get labelName(): string | undefined {
        return this['label_name'];
    }
    public withLabelValue(labelValue: string): MetricFilterParam {
        this['label_value'] = labelValue;
        return this;
    }
    public set labelValue(labelValue: string  | undefined) {
        this['label_value'] = labelValue;
    }
    public get labelValue(): string | undefined {
        return this['label_value'];
    }
    public withOperator(operator: string): MetricFilterParam {
        this['operator'] = operator;
        return this;
    }
}