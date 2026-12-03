import { BaseQuotaInfo } from './BaseQuotaInfo';


export class ModelManagementQuota {
    public min?: number;
    public max?: number;
    public quota?: number;
    public used?: number;
    public type?: ModelManagementQuotaTypeEnum | string;
    public constructor(min?: number, max?: number, quota?: number, used?: number, type?: string) { 
        this['min'] = min;
        this['max'] = max;
        this['quota'] = quota;
        this['used'] = used;
        this['type'] = type;
    }
    public withMin(min: number): ModelManagementQuota {
        this['min'] = min;
        return this;
    }
    public withMax(max: number): ModelManagementQuota {
        this['max'] = max;
        return this;
    }
    public withQuota(quota: number): ModelManagementQuota {
        this['quota'] = quota;
        return this;
    }
    public withUsed(used: number): ModelManagementQuota {
        this['used'] = used;
        return this;
    }
    public withType(type: ModelManagementQuotaTypeEnum | string): ModelManagementQuota {
        this['type'] = type;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ModelManagementQuotaTypeEnum {
    MODEL_PROVIDERS_COUNT = 'model_providers_count',
    TOTAL_MODEL_PROXIES_COUNT = 'total_model_proxies_count',
    MODEL_PROXIES_COUNT_PER_MODEL_PROVIDER = 'model_proxies_count_per_model_provider',
    MODELS_COUNT_PER_MODEL_PROVIDER = 'models_count_per_model_provider'
}
