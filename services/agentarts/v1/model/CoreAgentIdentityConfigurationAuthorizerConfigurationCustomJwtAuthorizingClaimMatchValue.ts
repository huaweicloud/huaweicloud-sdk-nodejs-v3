import { CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValueClaimMatchValue } from './CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValueClaimMatchValue';


export class CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValue {
    private 'claim_match_operator'?: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValueClaimMatchOperatorEnum | string;
    private 'claim_match_value'?: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValueClaimMatchValue;
    public constructor() { 
    }
    public withClaimMatchOperator(claimMatchOperator: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValueClaimMatchOperatorEnum | string): CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValue {
        this['claim_match_operator'] = claimMatchOperator;
        return this;
    }
    public set claimMatchOperator(claimMatchOperator: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValueClaimMatchOperatorEnum | string  | undefined) {
        this['claim_match_operator'] = claimMatchOperator;
    }
    public get claimMatchOperator(): CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValueClaimMatchOperatorEnum | string | undefined {
        return this['claim_match_operator'];
    }
    public withClaimMatchValue(claimMatchValue: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValueClaimMatchValue): CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValue {
        this['claim_match_value'] = claimMatchValue;
        return this;
    }
    public set claimMatchValue(claimMatchValue: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValueClaimMatchValue  | undefined) {
        this['claim_match_value'] = claimMatchValue;
    }
    public get claimMatchValue(): CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValueClaimMatchValue | undefined {
        return this['claim_match_value'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValueClaimMatchOperatorEnum {
    EQUALS = 'EQUALS',
    CONTAINS = 'CONTAINS',
    CONTAINS_ANY = 'CONTAINS_ANY'
}
