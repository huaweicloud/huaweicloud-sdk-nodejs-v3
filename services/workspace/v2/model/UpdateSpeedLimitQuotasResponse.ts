import { SpeedLimitQuotaItem } from './SpeedLimitQuotaItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateSpeedLimitQuotasResponse extends SdkResponse {
    private 'speed_limit_quotas'?: Array<SpeedLimitQuotaItem>;
    public constructor() { 
        super();
    }
    public withSpeedLimitQuotas(speedLimitQuotas: Array<SpeedLimitQuotaItem>): UpdateSpeedLimitQuotasResponse {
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