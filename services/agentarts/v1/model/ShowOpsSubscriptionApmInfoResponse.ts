
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsSubscriptionApmInfoResponse extends SdkResponse {
    public spec?: string;
    private 'business_id'?: string;
    private 'business_name'?: string;
    public constructor() { 
        super();
    }
    public withSpec(spec: string): ShowOpsSubscriptionApmInfoResponse {
        this['spec'] = spec;
        return this;
    }
    public withBusinessId(businessId: string): ShowOpsSubscriptionApmInfoResponse {
        this['business_id'] = businessId;
        return this;
    }
    public set businessId(businessId: string  | undefined) {
        this['business_id'] = businessId;
    }
    public get businessId(): string | undefined {
        return this['business_id'];
    }
    public withBusinessName(businessName: string): ShowOpsSubscriptionApmInfoResponse {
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