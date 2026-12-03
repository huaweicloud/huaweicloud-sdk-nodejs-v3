import { ShowOpsEvaluationTaskChartsStatusResponseBodyData } from './ShowOpsEvaluationTaskChartsStatusResponseBodyData';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsEvaluationTaskChartsStatusResponse extends SdkResponse {
    public data?: ShowOpsEvaluationTaskChartsStatusResponseBodyData;
    public constructor() { 
        super();
    }
    public withData(data: ShowOpsEvaluationTaskChartsStatusResponseBodyData): ShowOpsEvaluationTaskChartsStatusResponse {
        this['data'] = data;
        return this;
    }
}