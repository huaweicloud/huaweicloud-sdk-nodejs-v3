

export class DeleteFrequencyControlRuleRequest {
    private 'policy_id'?: string;
    private 'domain_name'?: string;
    private 'overseas_type'?: string;
    public constructor(policyId?: string, domainName?: string) { 
        this['policy_id'] = policyId;
        this['domain_name'] = domainName;
    }
    public withPolicyId(policyId: string): DeleteFrequencyControlRuleRequest {
        this['policy_id'] = policyId;
        return this;
    }
    public set policyId(policyId: string  | undefined) {
        this['policy_id'] = policyId;
    }
    public get policyId(): string | undefined {
        return this['policy_id'];
    }
    public withDomainName(domainName: string): DeleteFrequencyControlRuleRequest {
        this['domain_name'] = domainName;
        return this;
    }
    public set domainName(domainName: string  | undefined) {
        this['domain_name'] = domainName;
    }
    public get domainName(): string | undefined {
        return this['domain_name'];
    }
    public withOverseasType(overseasType: string): DeleteFrequencyControlRuleRequest {
        this['overseas_type'] = overseasType;
        return this;
    }
    public set overseasType(overseasType: string  | undefined) {
        this['overseas_type'] = overseasType;
    }
    public get overseasType(): string | undefined {
        return this['overseas_type'];
    }
}