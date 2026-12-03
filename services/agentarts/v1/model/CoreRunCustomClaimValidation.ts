import { CoreRunAuthorizingClaimMatchValue } from './CoreRunAuthorizingClaimMatchValue';


export class CoreRunCustomClaimValidation {
    private 'authorizing_claim_match_value'?: CoreRunAuthorizingClaimMatchValue;
    private 'inbound_token_claim_name'?: string;
    private 'inbound_token_claim_value_type'?: CoreRunCustomClaimValidationInboundTokenClaimValueTypeEnum | string;
    public constructor(authorizingClaimMatchValue?: CoreRunAuthorizingClaimMatchValue, inboundTokenClaimName?: string, inboundTokenClaimValueType?: string) { 
        this['authorizing_claim_match_value'] = authorizingClaimMatchValue;
        this['inbound_token_claim_name'] = inboundTokenClaimName;
        this['inbound_token_claim_value_type'] = inboundTokenClaimValueType;
    }
    public withAuthorizingClaimMatchValue(authorizingClaimMatchValue: CoreRunAuthorizingClaimMatchValue): CoreRunCustomClaimValidation {
        this['authorizing_claim_match_value'] = authorizingClaimMatchValue;
        return this;
    }
    public set authorizingClaimMatchValue(authorizingClaimMatchValue: CoreRunAuthorizingClaimMatchValue  | undefined) {
        this['authorizing_claim_match_value'] = authorizingClaimMatchValue;
    }
    public get authorizingClaimMatchValue(): CoreRunAuthorizingClaimMatchValue | undefined {
        return this['authorizing_claim_match_value'];
    }
    public withInboundTokenClaimName(inboundTokenClaimName: string): CoreRunCustomClaimValidation {
        this['inbound_token_claim_name'] = inboundTokenClaimName;
        return this;
    }
    public set inboundTokenClaimName(inboundTokenClaimName: string  | undefined) {
        this['inbound_token_claim_name'] = inboundTokenClaimName;
    }
    public get inboundTokenClaimName(): string | undefined {
        return this['inbound_token_claim_name'];
    }
    public withInboundTokenClaimValueType(inboundTokenClaimValueType: CoreRunCustomClaimValidationInboundTokenClaimValueTypeEnum | string): CoreRunCustomClaimValidation {
        this['inbound_token_claim_value_type'] = inboundTokenClaimValueType;
        return this;
    }
    public set inboundTokenClaimValueType(inboundTokenClaimValueType: CoreRunCustomClaimValidationInboundTokenClaimValueTypeEnum | string  | undefined) {
        this['inbound_token_claim_value_type'] = inboundTokenClaimValueType;
    }
    public get inboundTokenClaimValueType(): CoreRunCustomClaimValidationInboundTokenClaimValueTypeEnum | string | undefined {
        return this['inbound_token_claim_value_type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreRunCustomClaimValidationInboundTokenClaimValueTypeEnum {
    STRING = 'STRING',
    STRING_ARRAY = 'STRING_ARRAY'
}
