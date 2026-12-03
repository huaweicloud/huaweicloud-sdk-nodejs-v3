import { HdaVersionStatistic } from './HdaVersionStatistic';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CountServerByHdaVersionResponse extends SdkResponse {
    public statistics?: Array<HdaVersionStatistic>;
    public constructor() { 
        super();
    }
    public withStatistics(statistics: Array<HdaVersionStatistic>): CountServerByHdaVersionResponse {
        this['statistics'] = statistics;
        return this;
    }
}