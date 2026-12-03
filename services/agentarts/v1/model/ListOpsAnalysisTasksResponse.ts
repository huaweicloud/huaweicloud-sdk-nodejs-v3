import { OpsAnalysisTaskListInfo } from './OpsAnalysisTaskListInfo';
import { OpsAnalysisTaskStatusCount } from './OpsAnalysisTaskStatusCount';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsAnalysisTasksResponse extends SdkResponse {
    public total?: number;
    private 'status_count'?: OpsAnalysisTaskStatusCount;
    public tasks?: Array<OpsAnalysisTaskListInfo>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListOpsAnalysisTasksResponse {
        this['total'] = total;
        return this;
    }
    public withStatusCount(statusCount: OpsAnalysisTaskStatusCount): ListOpsAnalysisTasksResponse {
        this['status_count'] = statusCount;
        return this;
    }
    public set statusCount(statusCount: OpsAnalysisTaskStatusCount  | undefined) {
        this['status_count'] = statusCount;
    }
    public get statusCount(): OpsAnalysisTaskStatusCount | undefined {
        return this['status_count'];
    }
    public withTasks(tasks: Array<OpsAnalysisTaskListInfo>): ListOpsAnalysisTasksResponse {
        this['tasks'] = tasks;
        return this;
    }
}