

export class OpsSampleFilter {
    public field?: OpsSampleFilterFieldEnum | string;
    public operator?: OpsSampleFilterOperatorEnum | string;
    private 'label_name'?: string;
    public value?: object;
    public constructor(field?: string, operator?: string) { 
        this['field'] = field;
        this['operator'] = operator;
    }
    public withField(field: OpsSampleFilterFieldEnum | string): OpsSampleFilter {
        this['field'] = field;
        return this;
    }
    public withOperator(operator: OpsSampleFilterOperatorEnum | string): OpsSampleFilter {
        this['operator'] = operator;
        return this;
    }
    public withLabelName(labelName: string): OpsSampleFilter {
        this['label_name'] = labelName;
        return this;
    }
    public set labelName(labelName: string  | undefined) {
        this['label_name'] = labelName;
    }
    public get labelName(): string | undefined {
        return this['label_name'];
    }
    public withValue(value: object): OpsSampleFilter {
        this['value'] = value;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsSampleFilterFieldEnum {
    DURATION = 'Duration',
    LABEL = 'Label',
    INPUT = 'Input',
    OUTPUT = 'Output'
}
/**
    * @export
    * @enum {string}
    */
export enum OpsSampleFilterOperatorEnum {
    LIKE = 'like',
    NOT_LIKE = 'not_like',
    EQUALS = 'equals',
    EMPTY = 'empty',
    NOT_EMPTY = 'not_empty',
    GREATER_THAN = 'greater_than',
    LESS_THAN = 'less_than',
    IN = 'in',
    NOT_IN = 'not_in'
}
