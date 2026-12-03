

export class ListFilterParam {
    public name?: string;
    public value?: string;
    public operator?: ListFilterParamOperatorEnum | string;
    public constructor() { 
    }
    public withName(name: string): ListFilterParam {
        this['name'] = name;
        return this;
    }
    public withValue(value: string): ListFilterParam {
        this['value'] = value;
        return this;
    }
    public withOperator(operator: ListFilterParamOperatorEnum | string): ListFilterParam {
        this['operator'] = operator;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListFilterParamOperatorEnum {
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
