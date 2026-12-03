import { OpsModelTuningTask } from './OpsModelTuningTask';
import { OpsModelTuningTaskStatusCount } from './OpsModelTuningTaskStatusCount';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsModelTuningTasksResponse extends SdkResponse {
    public total?: number;
    private 'status_count'?: OpsModelTuningTaskStatusCount;
    public tasks?: Array<OpsModelTuningTask>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListOpsModelTuningTasksResponse {
        this['total'] = total;
        return this;
    }
    public withStatusCount(statusCount: OpsModelTuningTaskStatusCount): ListOpsModelTuningTasksResponse {
        this['status_count'] = statusCount;
        return this;
    }
    public set statusCount(statusCount: OpsModelTuningTaskStatusCount  | undefined) {
        this['status_count'] = statusCount;
    }
    public get statusCount(): OpsModelTuningTaskStatusCount | undefined {
        return this['status_count'];
    }
    public withTasks(tasks: Array<OpsModelTuningTask>): ListOpsModelTuningTasksResponse {
        this['tasks'] = tasks;
        return this;
    }
}