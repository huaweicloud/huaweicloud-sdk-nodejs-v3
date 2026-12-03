import { InlineResponse204Data } from './InlineResponse204Data';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class BatchDeleteOpsEvaluationTasksResponse extends SdkResponse {
    public data?: InlineResponse204Data;
    public constructor() { 
        super();
    }
    public withData(data: InlineResponse204Data): BatchDeleteOpsEvaluationTasksResponse {
        this['data'] = data;
        return this;
    }
}