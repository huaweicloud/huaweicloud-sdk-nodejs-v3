

export class ListFrequencyControlRuleRequest {
    private 'domain_name'?: string;
    private 'overseas_type'?: ListFrequencyControlRuleRequestOverseasTypeEnum | number;
    public constructor() { 
    }
    public withDomainName(domainName: string): ListFrequencyControlRuleRequest {
        this['domain_name'] = domainName;
        return this;
    }
    public set domainName(domainName: string  | undefined) {
        this['domain_name'] = domainName;
    }
    public get domainName(): string | undefined {
        return this['domain_name'];
    }
    public withOverseasType(overseasType: ListFrequencyControlRuleRequestOverseasTypeEnum | number): ListFrequencyControlRuleRequest {
        this['overseas_type'] = overseasType;
        return this;
    }
    public set overseasType(overseasType: ListFrequencyControlRuleRequestOverseasTypeEnum | number  | undefined) {
        this['overseas_type'] = overseasType;
    }
    public get overseasType(): ListFrequencyControlRuleRequestOverseasTypeEnum | number | undefined {
        return this['overseas_type'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListFrequencyControlRuleRequestOverseasTypeEnum {
    NUMBER_1 = 1,
    NUMBER_0 = 0
}
