

export class SubscribeApmRes {
    public spec?: string;
    private 'business_id'?: string;
    private 'business_name'?: string;
    public constructor() { 
    }
    public withSpec(spec: string): SubscribeApmRes {
        this['spec'] = spec;
        return this;
    }
    public withBusinessId(businessId: string): SubscribeApmRes {
        this['business_id'] = businessId;
        return this;
    }
    public set businessId(businessId: string  | undefined) {
        this['business_id'] = businessId;
    }
    public get businessId(): string | undefined {
        return this['business_id'];
    }
    public withBusinessName(businessName: string): SubscribeApmRes {
        this['business_name'] = businessName;
        return this;
    }
    public set businessName(businessName: string  | undefined) {
        this['business_name'] = businessName;
    }
    public get businessName(): string | undefined {
        return this['business_name'];
    }
}