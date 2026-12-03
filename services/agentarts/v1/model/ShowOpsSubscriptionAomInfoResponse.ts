
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsSubscriptionAomInfoResponse extends SdkResponse {
    private 'prom_id'?: string;
    private 'prom_name'?: string;
    private 'access_code'?: string;
    private 'access_code_id'?: string;
    public constructor() { 
        super();
    }
    public withPromId(promId: string): ShowOpsSubscriptionAomInfoResponse {
        this['prom_id'] = promId;
        return this;
    }
    public set promId(promId: string  | undefined) {
        this['prom_id'] = promId;
    }
    public get promId(): string | undefined {
        return this['prom_id'];
    }
    public withPromName(promName: string): ShowOpsSubscriptionAomInfoResponse {
        this['prom_name'] = promName;
        return this;
    }
    public set promName(promName: string  | undefined) {
        this['prom_name'] = promName;
    }
    public get promName(): string | undefined {
        return this['prom_name'];
    }
    public withAccessCode(accessCode: string): ShowOpsSubscriptionAomInfoResponse {
        this['access_code'] = accessCode;
        return this;
    }
    public set accessCode(accessCode: string  | undefined) {
        this['access_code'] = accessCode;
    }
    public get accessCode(): string | undefined {
        return this['access_code'];
    }
    public withAccessCodeId(accessCodeId: string): ShowOpsSubscriptionAomInfoResponse {
        this['access_code_id'] = accessCodeId;
        return this;
    }
    public set accessCodeId(accessCodeId: string  | undefined) {
        this['access_code_id'] = accessCodeId;
    }
    public get accessCodeId(): string | undefined {
        return this['access_code_id'];
    }
}