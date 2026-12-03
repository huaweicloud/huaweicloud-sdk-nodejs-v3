import { SpeedLimitQuotaItem } from './SpeedLimitQuotaItem';


export class UpdateSpeedLimitQuotasReq {
    private 'speed_limit_quotas'?: Array<SpeedLimitQuotaItem>;
    public constructor(speedLimitQuotas?: Array<SpeedLimitQuotaItem>) { 
        this['speed_limit_quotas'] = speedLimitQuotas;
    }
    public withSpeedLimitQuotas(speedLimitQuotas: Array<SpeedLimitQuotaItem>): UpdateSpeedLimitQuotasReq {
        this['speed_limit_quotas'] = speedLimitQuotas;
        return this;
    }
    public set speedLimitQuotas(speedLimitQuotas: Array<SpeedLimitQuotaItem>  | undefined) {
        this['speed_limit_quotas'] = speedLimitQuotas;
    }
    public get speedLimitQuotas(): Array<SpeedLimitQuotaItem> | undefined {
        return this['speed_limit_quotas'];
    }
}