import { ConditionResp } from './ConditionResp';


export class CombRelationResp {
    private 'logical_operator'?: CombRelationRespLogicalOperatorEnum | string;
    public conditions?: Array<ConditionResp>;
    public constructor(logicalOperator?: string, conditions?: Array<ConditionResp>) { 
        this['logical_operator'] = logicalOperator;
        this['conditions'] = conditions;
    }
    public withLogicalOperator(logicalOperator: CombRelationRespLogicalOperatorEnum | string): CombRelationResp {
        this['logical_operator'] = logicalOperator;
        return this;
    }
    public set logicalOperator(logicalOperator: CombRelationRespLogicalOperatorEnum | string  | undefined) {
        this['logical_operator'] = logicalOperator;
    }
    public get logicalOperator(): CombRelationRespLogicalOperatorEnum | string | undefined {
        return this['logical_operator'];
    }
    public withConditions(conditions: Array<ConditionResp>): CombRelationResp {
        this['conditions'] = conditions;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CombRelationRespLogicalOperatorEnum {
    ALL = 'ALL',
    ANY = 'ANY'
}
