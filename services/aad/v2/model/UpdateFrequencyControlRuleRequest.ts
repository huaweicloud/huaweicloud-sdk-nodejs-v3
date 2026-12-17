import { UpdateFrequencyControlRuleRequestBody } from './UpdateFrequencyControlRuleRequestBody';


export class UpdateFrequencyControlRuleRequest {
    private 'policy_id'?: string;
    private 'domain_name'?: string;
    private 'overseas_type'?: number;
    public body?: UpdateFrequencyControlRuleRequestBody;
    public constructor(policyId?: string, domainName?: string, overseasType?: number) { 
        this['policy_id'] = policyId;
        this['domain_name'] = domainName;
        this['overseas_type'] = overseasType;
    }
    public withPolicyId(policyId: string): UpdateFrequencyControlRuleRequest {
        this['policy_id'] = policyId;
        return this;
    }
    public set policyId(policyId: string  | undefined) {
        this['policy_id'] = policyId;
    }
    public get policyId(): string | undefined {
        return this['policy_id'];
    }
    public withDomainName(domainName: string): UpdateFrequencyControlRuleRequest {
        this['domain_name'] = domainName;
        return this;
    }
    public set domainName(domainName: string  | undefined) {
        this['domain_name'] = domainName;
    }
    public get domainName(): string | undefined {
        return this['domain_name'];
    }
    public withOverseasType(overseasType: number): UpdateFrequencyControlRuleRequest {
        this['overseas_type'] = overseasType;
        return this;
    }
    public set overseasType(overseasType: number  | undefined) {
        this['overseas_type'] = overseasType;
    }
    public get overseasType(): number | undefined {
        return this['overseas_type'];
    }
    public withBody(body: UpdateFrequencyControlRuleRequestBody): UpdateFrequencyControlRuleRequest {
        this['body'] = body;
        return this;
    }
}