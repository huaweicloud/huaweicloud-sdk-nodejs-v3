import { OpsScoreDistributionData } from './OpsScoreDistributionData';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsEvaluationTaskChartsScoreDistributionResponse extends SdkResponse {
    public data?: OpsScoreDistributionData;
    public constructor() { 
        super();
    }
    public withData(data: OpsScoreDistributionData): ShowOpsEvaluationTaskChartsScoreDistributionResponse {
        this['data'] = data;
        return this;
    }
}