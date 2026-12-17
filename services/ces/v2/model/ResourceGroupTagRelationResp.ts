

export class ResourceGroupTagRelationResp {
    public key?: string;
    public operator?: ResourceGroupTagRelationRespOperatorEnum | string;
    public value?: string;
    public constructor(key?: string) { 
        this['key'] = key;
    }
    public withKey(key: string): ResourceGroupTagRelationResp {
        this['key'] = key;
        return this;
    }
    public withOperator(operator: ResourceGroupTagRelationRespOperatorEnum | string): ResourceGroupTagRelationResp {
        this['operator'] = operator;
        return this;
    }
    public withValue(value: string): ResourceGroupTagRelationResp {
        this['value'] = value;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ResourceGroupTagRelationRespOperatorEnum {
    INCLUDE = 'include',
    PREFIX = 'prefix',
    SUFFIX = 'suffix',
    NOTINCLUDE = 'notInclude',
    EQUAL = 'equal',
    ALL = 'all'
}
