import { CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValue } from './CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValue';


export class CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtCustomClaims {
    private 'inbound_token_claim_name'?: string;
    private 'inbound_token_claim_value_type'?: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtCustomClaimsInboundTokenClaimValueTypeEnum | string;
    private 'authorizing_claim_match_value'?: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValue;
    public constructor() { 
    }
    public withInboundTokenClaimName(inboundTokenClaimName: string): CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtCustomClaims {
        this['inbound_token_claim_name'] = inboundTokenClaimName;
        return this;
    }
    public set inboundTokenClaimName(inboundTokenClaimName: string  | undefined) {
        this['inbound_token_claim_name'] = inboundTokenClaimName;
    }
    public get inboundTokenClaimName(): string | undefined {
        return this['inbound_token_claim_name'];
    }
    public withInboundTokenClaimValueType(inboundTokenClaimValueType: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtCustomClaimsInboundTokenClaimValueTypeEnum | string): CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtCustomClaims {
        this['inbound_token_claim_value_type'] = inboundTokenClaimValueType;
        return this;
    }
    public set inboundTokenClaimValueType(inboundTokenClaimValueType: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtCustomClaimsInboundTokenClaimValueTypeEnum | string  | undefined) {
        this['inbound_token_claim_value_type'] = inboundTokenClaimValueType;
    }
    public get inboundTokenClaimValueType(): CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtCustomClaimsInboundTokenClaimValueTypeEnum | string | undefined {
        return this['inbound_token_claim_value_type'];
    }
    public withAuthorizingClaimMatchValue(authorizingClaimMatchValue: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValue): CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtCustomClaims {
        this['authorizing_claim_match_value'] = authorizingClaimMatchValue;
        return this;
    }
    public set authorizingClaimMatchValue(authorizingClaimMatchValue: CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValue  | undefined) {
        this['authorizing_claim_match_value'] = authorizingClaimMatchValue;
    }
    public get authorizingClaimMatchValue(): CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtAuthorizingClaimMatchValue | undefined {
        return this['authorizing_claim_match_value'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreAgentIdentityConfigurationAuthorizerConfigurationCustomJwtCustomClaimsInboundTokenClaimValueTypeEnum {
    STRING = 'STRING',
    STRING_ARRAY = 'STRING_ARRAY'
}
