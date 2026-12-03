import { ListOpsEvaluationTaskResultsResponseBodyData } from './ListOpsEvaluationTaskResultsResponseBodyData';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsEvaluationTaskResultsResponse extends SdkResponse {
    public data?: ListOpsEvaluationTaskResultsResponseBodyData;
    public constructor() { 
        super();
    }
    public withData(data: ListOpsEvaluationTaskResultsResponseBodyData): ListOpsEvaluationTaskResultsResponse {
        this['data'] = data;
        return this;
    }
}