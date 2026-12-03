import { CoreGatewayAuthorizingClaimMatchValue } from './CoreGatewayAuthorizingClaimMatchValue';


export class CoreGatewayCustomClaimValidation {
    private 'inbound_token_claim_name'?: string;
    private 'inbound_token_claim_value_type'?: CoreGatewayCustomClaimValidationInboundTokenClaimValueTypeEnum | string;
    private 'authorizing_claim_match_value'?: CoreGatewayAuthorizingClaimMatchValue;
    public constructor(inboundTokenClaimName?: string, inboundTokenClaimValueType?: string, authorizingClaimMatchValue?: CoreGatewayAuthorizingClaimMatchValue) { 
        this['inbound_token_claim_name'] = inboundTokenClaimName;
        this['inbound_token_claim_value_type'] = inboundTokenClaimValueType;
        this['authorizing_claim_match_value'] = authorizingClaimMatchValue;
    }
    public withInboundTokenClaimName(inboundTokenClaimName: string): CoreGatewayCustomClaimValidation {
        this['inbound_token_claim_name'] = inboundTokenClaimName;
        return this;
    }
    public set inboundTokenClaimName(inboundTokenClaimName: string  | undefined) {
        this['inbound_token_claim_name'] = inboundTokenClaimName;
    }
    public get inboundTokenClaimName(): string | undefined {
        return this['inbound_token_claim_name'];
    }
    public withInboundTokenClaimValueType(inboundTokenClaimValueType: CoreGatewayCustomClaimValidationInboundTokenClaimValueTypeEnum | string): CoreGatewayCustomClaimValidation {
        this['inbound_token_claim_value_type'] = inboundTokenClaimValueType;
        return this;
    }
    public set inboundTokenClaimValueType(inboundTokenClaimValueType: CoreGatewayCustomClaimValidationInboundTokenClaimValueTypeEnum | string  | undefined) {
        this['inbound_token_claim_value_type'] = inboundTokenClaimValueType;
    }
    public get inboundTokenClaimValueType(): CoreGatewayCustomClaimValidationInboundTokenClaimValueTypeEnum | string | undefined {
        return this['inbound_token_claim_value_type'];
    }
    public withAuthorizingClaimMatchValue(authorizingClaimMatchValue: CoreGatewayAuthorizingClaimMatchValue): CoreGatewayCustomClaimValidation {
        this['authorizing_claim_match_value'] = authorizingClaimMatchValue;
        return this;
    }
    public set authorizingClaimMatchValue(authorizingClaimMatchValue: CoreGatewayAuthorizingClaimMatchValue  | undefined) {
        this['authorizing_claim_match_value'] = authorizingClaimMatchValue;
    }
    public get authorizingClaimMatchValue(): CoreGatewayAuthorizingClaimMatchValue | undefined {
        return this['authorizing_claim_match_value'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreGatewayCustomClaimValidationInboundTokenClaimValueTypeEnum {
    STRING = 'string',
    STRING_ARRAY = 'string_array'
}
