

export class BaseQuotaInfo {
    public min?: number;
    public max?: number;
    public quota?: number;
    public used?: number;
    public constructor() { 
    }
    public withMin(min: number): BaseQuotaInfo {
        this['min'] = min;
        return this;
    }
    public withMax(max: number): BaseQuotaInfo {
        this['max'] = max;
        return this;
    }
    public withQuota(quota: number): BaseQuotaInfo {
        this['quota'] = quota;
        return this;
    }
    public withUsed(used: number): BaseQuotaInfo {
        this['used'] = used;
        return this;
    }
}