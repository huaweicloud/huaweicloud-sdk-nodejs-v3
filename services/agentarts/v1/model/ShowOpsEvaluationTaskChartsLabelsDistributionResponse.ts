import { OpsChartsTagDistributionItem } from './OpsChartsTagDistributionItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsEvaluationTaskChartsLabelsDistributionResponse extends SdkResponse {
    public data?: Array<OpsChartsTagDistributionItem>;
    public constructor() { 
        super();
    }
    public withData(data: Array<OpsChartsTagDistributionItem>): ShowOpsEvaluationTaskChartsLabelsDistributionResponse {
        this['data'] = data;
        return this;
    }
}