import { CompareResultItem } from './CompareResultItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsEvaluationTasksCompareResultResponse extends SdkResponse {
    public data?: Array<CompareResultItem>;
    public constructor() { 
        super();
    }
    public withData(data: Array<CompareResultItem>): ShowOpsEvaluationTasksCompareResultResponse {
        this['data'] = data;
        return this;
    }
}