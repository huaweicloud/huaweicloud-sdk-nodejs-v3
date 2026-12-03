import { ShowOpsEvaluationTaskResponseBodyData } from './ShowOpsEvaluationTaskResponseBodyData';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsEvaluationTaskResponse extends SdkResponse {
    public data?: ShowOpsEvaluationTaskResponseBodyData;
    public constructor() { 
        super();
    }
    public withData(data: ShowOpsEvaluationTaskResponseBodyData): ShowOpsEvaluationTaskResponse {
        this['data'] = data;
        return this;
    }
}