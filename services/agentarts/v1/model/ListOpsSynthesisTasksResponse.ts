import { EvaluationOpsSynthesisTaskSummary } from './EvaluationOpsSynthesisTaskSummary';
import { ListOpsSynthesisTasksResponseBodyTotalTaskStatus } from './ListOpsSynthesisTasksResponseBodyTotalTaskStatus';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsSynthesisTasksResponse extends SdkResponse {
    public syntheses?: Array<EvaluationOpsSynthesisTaskSummary>;
    public total?: number;
    private 'total_task_status'?: ListOpsSynthesisTasksResponseBodyTotalTaskStatus;
    public constructor() { 
        super();
    }
    public withSyntheses(syntheses: Array<EvaluationOpsSynthesisTaskSummary>): ListOpsSynthesisTasksResponse {
        this['syntheses'] = syntheses;
        return this;
    }
    public withTotal(total: number): ListOpsSynthesisTasksResponse {
        this['total'] = total;
        return this;
    }
    public withTotalTaskStatus(totalTaskStatus: ListOpsSynthesisTasksResponseBodyTotalTaskStatus): ListOpsSynthesisTasksResponse {
        this['total_task_status'] = totalTaskStatus;
        return this;
    }
    public set totalTaskStatus(totalTaskStatus: ListOpsSynthesisTasksResponseBodyTotalTaskStatus  | undefined) {
        this['total_task_status'] = totalTaskStatus;
    }
    public get totalTaskStatus(): ListOpsSynthesisTasksResponseBodyTotalTaskStatus | undefined {
        return this['total_task_status'];
    }
}