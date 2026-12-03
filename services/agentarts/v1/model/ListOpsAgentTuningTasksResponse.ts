import { OpsAgentTuningTaskListInfo } from './OpsAgentTuningTaskListInfo';
import { OpsAgentTuningTaskStatusCount } from './OpsAgentTuningTaskStatusCount';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsAgentTuningTasksResponse extends SdkResponse {
    public total?: number;
    private 'status_count'?: OpsAgentTuningTaskStatusCount;
    public tasks?: Array<OpsAgentTuningTaskListInfo>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListOpsAgentTuningTasksResponse {
        this['total'] = total;
        return this;
    }
    public withStatusCount(statusCount: OpsAgentTuningTaskStatusCount): ListOpsAgentTuningTasksResponse {
        this['status_count'] = statusCount;
        return this;
    }
    public set statusCount(statusCount: OpsAgentTuningTaskStatusCount  | undefined) {
        this['status_count'] = statusCount;
    }
    public get statusCount(): OpsAgentTuningTaskStatusCount | undefined {
        return this['status_count'];
    }
    public withTasks(tasks: Array<OpsAgentTuningTaskListInfo>): ListOpsAgentTuningTasksResponse {
        this['tasks'] = tasks;
        return this;
    }
}