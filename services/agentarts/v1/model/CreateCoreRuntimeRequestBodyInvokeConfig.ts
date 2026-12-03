

export class CreateCoreRuntimeRequestBodyInvokeConfig {
    private 'url_match_type'?: CreateCoreRuntimeRequestBodyInvokeConfigUrlMatchTypeEnum | string;
    public constructor() { 
    }
    public withUrlMatchType(urlMatchType: CreateCoreRuntimeRequestBodyInvokeConfigUrlMatchTypeEnum | string): CreateCoreRuntimeRequestBodyInvokeConfig {
        this['url_match_type'] = urlMatchType;
        return this;
    }
    public set urlMatchType(urlMatchType: CreateCoreRuntimeRequestBodyInvokeConfigUrlMatchTypeEnum | string  | undefined) {
        this['url_match_type'] = urlMatchType;
    }
    public get urlMatchType(): CreateCoreRuntimeRequestBodyInvokeConfigUrlMatchTypeEnum | string | undefined {
        return this['url_match_type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateCoreRuntimeRequestBodyInvokeConfigUrlMatchTypeEnum {
    ACCURATE_MATCH = 'ACCURATE_MATCH',
    PREFIX_MATCH = 'PREFIX_MATCH'
}
