import { ClientVersionStatistic } from './ClientVersionStatistic';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListClientVersionStatisticsResponse extends SdkResponse {
    public statistics?: Array<ClientVersionStatistic>;
    public constructor() { 
        super();
    }
    public withStatistics(statistics: Array<ClientVersionStatistic>): ListClientVersionStatisticsResponse {
        this['statistics'] = statistics;
        return this;
    }
}