import { OpsAnalysisTaskInstanceListInfo } from './OpsAnalysisTaskInstanceListInfo';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListOpsAnalysisTaskInstancesResponse extends SdkResponse {
    public total?: number;
    private 'task_instances'?: Array<OpsAnalysisTaskInstanceListInfo>;
    public constructor() { 
        super();
    }
    public withTotal(total: number): ListOpsAnalysisTaskInstancesResponse {
        this['total'] = total;
        return this;
    }
    public withTaskInstances(taskInstances: Array<OpsAnalysisTaskInstanceListInfo>): ListOpsAnalysisTaskInstancesResponse {
        this['task_instances'] = taskInstances;
        return this;
    }
    public set taskInstances(taskInstances: Array<OpsAnalysisTaskInstanceListInfo>  | undefined) {
        this['task_instances'] = taskInstances;
    }
    public get taskInstances(): Array<OpsAnalysisTaskInstanceListInfo> | undefined {
        return this['task_instances'];
    }
}