

export class OpsEvaluationQuotaResponse {
    public type?: string;
    private 'free_quota_limit'?: number;
    private 'free_used'?: number;
    private 'total_quota_limit'?: number;
    private 'total_used_count'?: number;
    public constructor(type?: string, totalQuotaLimit?: number, totalUsedCount?: number) { 
        this['type'] = type;
        this['total_quota_limit'] = totalQuotaLimit;
        this['total_used_count'] = totalUsedCount;
    }
    public withType(type: string): OpsEvaluationQuotaResponse {
        this['type'] = type;
        return this;
    }
    public withFreeQuotaLimit(freeQuotaLimit: number): OpsEvaluationQuotaResponse {
        this['free_quota_limit'] = freeQuotaLimit;
        return this;
    }
    public set freeQuotaLimit(freeQuotaLimit: number  | undefined) {
        this['free_quota_limit'] = freeQuotaLimit;
    }
    public get freeQuotaLimit(): number | undefined {
        return this['free_quota_limit'];
    }
    public withFreeUsed(freeUsed: number): OpsEvaluationQuotaResponse {
        this['free_used'] = freeUsed;
        return this;
    }
    public set freeUsed(freeUsed: number  | undefined) {
        this['free_used'] = freeUsed;
    }
    public get freeUsed(): number | undefined {
        return this['free_used'];
    }
    public withTotalQuotaLimit(totalQuotaLimit: number): OpsEvaluationQuotaResponse {
        this['total_quota_limit'] = totalQuotaLimit;
        return this;
    }
    public set totalQuotaLimit(totalQuotaLimit: number  | undefined) {
        this['total_quota_limit'] = totalQuotaLimit;
    }
    public get totalQuotaLimit(): number | undefined {
        return this['total_quota_limit'];
    }
    public withTotalUsedCount(totalUsedCount: number): OpsEvaluationQuotaResponse {
        this['total_used_count'] = totalUsedCount;
        return this;
    }
    public set totalUsedCount(totalUsedCount: number  | undefined) {
        this['total_used_count'] = totalUsedCount;
    }
    public get totalUsedCount(): number | undefined {
        return this['total_used_count'];
    }
}