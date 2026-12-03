

export class CoreGatewayTargetInferenceProviderPrefix {
    public separator?: CoreGatewayTargetInferenceProviderPrefixSeparatorEnum | string;
    public strip?: boolean;
    public constructor() { 
    }
    public withSeparator(separator: CoreGatewayTargetInferenceProviderPrefixSeparatorEnum | string): CoreGatewayTargetInferenceProviderPrefix {
        this['separator'] = separator;
        return this;
    }
    public withStrip(strip: boolean): CoreGatewayTargetInferenceProviderPrefix {
        this['strip'] = strip;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreGatewayTargetInferenceProviderPrefixSeparatorEnum {
    Period = '.',
    Slash = '/'
}
