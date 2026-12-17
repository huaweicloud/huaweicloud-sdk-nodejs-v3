import { AddFrequencyControlRuleRequestBody } from './AddFrequencyControlRuleRequestBody';


export class AddFrequencyControlRuleRequest {
    private 'domain_name'?: string;
    private 'overseas_type'?: AddFrequencyControlRuleRequestOverseasTypeEnum | number;
    public body?: AddFrequencyControlRuleRequestBody;
    public constructor(domainName?: string) { 
        this['domain_name'] = domainName;
    }
    public withDomainName(domainName: string): AddFrequencyControlRuleRequest {
        this['domain_name'] = domainName;
        return this;
    }
    public set domainName(domainName: string  | undefined) {
        this['domain_name'] = domainName;
    }
    public get domainName(): string | undefined {
        return this['domain_name'];
    }
    public withOverseasType(overseasType: AddFrequencyControlRuleRequestOverseasTypeEnum | number): AddFrequencyControlRuleRequest {
        this['overseas_type'] = overseasType;
        return this;
    }
    public set overseasType(overseasType: AddFrequencyControlRuleRequestOverseasTypeEnum | number  | undefined) {
        this['overseas_type'] = overseasType;
    }
    public get overseasType(): AddFrequencyControlRuleRequestOverseasTypeEnum | number | undefined {
        return this['overseas_type'];
    }
    public withBody(body: AddFrequencyControlRuleRequestBody): AddFrequencyControlRuleRequest {
        this['body'] = body;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum AddFrequencyControlRuleRequestOverseasTypeEnum {
    NUMBER_0 = 0,
    NUMBER_1 = 1
}
