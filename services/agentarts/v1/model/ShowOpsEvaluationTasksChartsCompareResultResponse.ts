import { ShowOpsEvaluationTasksChartsCompareResultResponseBodyData } from './ShowOpsEvaluationTasksChartsCompareResultResponseBodyData';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsEvaluationTasksChartsCompareResultResponse extends SdkResponse {
    public data?: ShowOpsEvaluationTasksChartsCompareResultResponseBodyData;
    public constructor() { 
        super();
    }
    public withData(data: ShowOpsEvaluationTasksChartsCompareResultResponseBodyData): ShowOpsEvaluationTasksChartsCompareResultResponse {
        this['data'] = data;
        return this;
    }
}