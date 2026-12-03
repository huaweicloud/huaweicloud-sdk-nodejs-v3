import { CoreGatewayMatchValue } from './CoreGatewayMatchValue';


export class CoreGatewayAuthorizingClaimMatchValue {
    private 'match_operator'?: CoreGatewayAuthorizingClaimMatchValueMatchOperatorEnum | string;
    private 'match_value'?: CoreGatewayMatchValue;
    public constructor(matchOperator?: string, matchValue?: CoreGatewayMatchValue) { 
        this['match_operator'] = matchOperator;
        this['match_value'] = matchValue;
    }
    public withMatchOperator(matchOperator: CoreGatewayAuthorizingClaimMatchValueMatchOperatorEnum | string): CoreGatewayAuthorizingClaimMatchValue {
        this['match_operator'] = matchOperator;
        return this;
    }
    public set matchOperator(matchOperator: CoreGatewayAuthorizingClaimMatchValueMatchOperatorEnum | string  | undefined) {
        this['match_operator'] = matchOperator;
    }
    public get matchOperator(): CoreGatewayAuthorizingClaimMatchValueMatchOperatorEnum | string | undefined {
        return this['match_operator'];
    }
    public withMatchValue(matchValue: CoreGatewayMatchValue): CoreGatewayAuthorizingClaimMatchValue {
        this['match_value'] = matchValue;
        return this;
    }
    public set matchValue(matchValue: CoreGatewayMatchValue  | undefined) {
        this['match_value'] = matchValue;
    }
    public get matchValue(): CoreGatewayMatchValue | undefined {
        return this['match_value'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreGatewayAuthorizingClaimMatchValueMatchOperatorEnum {
    EQUALS = 'equals',
    CONTAINS = 'contains',
    CONTAINS_ANY = 'contains_any'
}
