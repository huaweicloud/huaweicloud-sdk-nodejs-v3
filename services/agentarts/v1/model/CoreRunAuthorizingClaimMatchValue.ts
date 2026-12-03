import { CoreRunClaimMatchValue } from './CoreRunClaimMatchValue';


export class CoreRunAuthorizingClaimMatchValue {
    private 'claim_match_operator'?: CoreRunAuthorizingClaimMatchValueClaimMatchOperatorEnum | string;
    private 'claim_match_value'?: CoreRunClaimMatchValue;
    public constructor(claimMatchOperator?: string, claimMatchValue?: CoreRunClaimMatchValue) { 
        this['claim_match_operator'] = claimMatchOperator;
        this['claim_match_value'] = claimMatchValue;
    }
    public withClaimMatchOperator(claimMatchOperator: CoreRunAuthorizingClaimMatchValueClaimMatchOperatorEnum | string): CoreRunAuthorizingClaimMatchValue {
        this['claim_match_operator'] = claimMatchOperator;
        return this;
    }
    public set claimMatchOperator(claimMatchOperator: CoreRunAuthorizingClaimMatchValueClaimMatchOperatorEnum | string  | undefined) {
        this['claim_match_operator'] = claimMatchOperator;
    }
    public get claimMatchOperator(): CoreRunAuthorizingClaimMatchValueClaimMatchOperatorEnum | string | undefined {
        return this['claim_match_operator'];
    }
    public withClaimMatchValue(claimMatchValue: CoreRunClaimMatchValue): CoreRunAuthorizingClaimMatchValue {
        this['claim_match_value'] = claimMatchValue;
        return this;
    }
    public set claimMatchValue(claimMatchValue: CoreRunClaimMatchValue  | undefined) {
        this['claim_match_value'] = claimMatchValue;
    }
    public get claimMatchValue(): CoreRunClaimMatchValue | undefined {
        return this['claim_match_value'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreRunAuthorizingClaimMatchValueClaimMatchOperatorEnum {
    EQUALS = 'EQUALS',
    CONTAINS = 'CONTAINS',
    CONTAINS_ANY = 'CONTAINS_ANY'
}
