

export class FilterParam {
    private 'label_name'?: string;
    private 'label_value'?: string;
    public operator?: FilterParamOperatorEnum | string;
    public constructor() { 
    }
    public withLabelName(labelName: string): FilterParam {
        this['label_name'] = labelName;
        return this;
    }
    public set labelName(labelName: string  | undefined) {
        this['label_name'] = labelName;
    }
    public get labelName(): string | undefined {
        return this['label_name'];
    }
    public withLabelValue(labelValue: string): FilterParam {
        this['label_value'] = labelValue;
        return this;
    }
    public set labelValue(labelValue: string  | undefined) {
        this['label_value'] = labelValue;
    }
    public get labelValue(): string | undefined {
        return this['label_value'];
    }
    public withOperator(operator: FilterParamOperatorEnum | string): FilterParam {
        this['operator'] = operator;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum FilterParamOperatorEnum {
    EQUAL = 'equal',
    LIKE = 'like',
    NOT_LIKE = 'not_like',
    EMPTY = 'empty',
    NOT_EMPTY = 'not_empty',
    GREATER_THAN = 'greater_than',
    LESS_THAN = 'less_than',
    IN = 'in',
    NOT_IN = 'not_in'
}
