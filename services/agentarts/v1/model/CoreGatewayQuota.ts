import { BaseQuotaInfo } from './BaseQuotaInfo';


export class CoreGatewayQuota {
    public min?: number;
    public max?: number;
    public quota?: number;
    public used?: number;
    public type?: CoreGatewayQuotaTypeEnum | string;
    public constructor(min?: number, max?: number, quota?: number, used?: number, type?: string) { 
        this['min'] = min;
        this['max'] = max;
        this['quota'] = quota;
        this['used'] = used;
        this['type'] = type;
    }
    public withMin(min: number): CoreGatewayQuota {
        this['min'] = min;
        return this;
    }
    public withMax(max: number): CoreGatewayQuota {
        this['max'] = max;
        return this;
    }
    public withQuota(quota: number): CoreGatewayQuota {
        this['quota'] = quota;
        return this;
    }
    public withUsed(used: number): CoreGatewayQuota {
        this['used'] = used;
        return this;
    }
    public withType(type: CoreGatewayQuotaTypeEnum | string): CoreGatewayQuota {
        this['type'] = type;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreGatewayQuotaTypeEnum {
    GATEWAY_COUNT = 'gateway_count',
    TARGET_COUNT_PER_GATEWAY = 'target_count_per_gateway',
    OPERATIONS_COUNT_PER_INFERENCE_TARGET = 'operations_count_per_inference_target'
}
