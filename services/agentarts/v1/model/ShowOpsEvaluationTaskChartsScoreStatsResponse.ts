import { ShowOpsEvaluationTaskChartsScoreStatsResponseBodyData } from './ShowOpsEvaluationTaskChartsScoreStatsResponseBodyData';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsEvaluationTaskChartsScoreStatsResponse extends SdkResponse {
    public data?: ShowOpsEvaluationTaskChartsScoreStatsResponseBodyData;
    public constructor() { 
        super();
    }
    public withData(data: ShowOpsEvaluationTaskChartsScoreStatsResponseBodyData): ShowOpsEvaluationTaskChartsScoreStatsResponse {
        this['data'] = data;
        return this;
    }
}