import { ListOpsEvaluationTasksResponseBodyData } from './ListOpsEvaluationTasksResponseBodyData';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsEvaluationTasksResponse extends SdkResponse {
    public data?: ListOpsEvaluationTasksResponseBodyData;
    public constructor() { 
        super();
    }
    public withData(data: ListOpsEvaluationTasksResponseBodyData): ListOpsEvaluationTasksResponse {
        this['data'] = data;
        return this;
    }
}