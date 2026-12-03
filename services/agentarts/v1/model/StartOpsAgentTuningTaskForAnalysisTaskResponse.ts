
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class StartOpsAgentTuningTaskForAnalysisTaskResponse extends SdkResponse {
    public tasks?: Array<string>;
    public constructor() { 
        super();
    }
    public withTasks(tasks: Array<string>): StartOpsAgentTuningTaskForAnalysisTaskResponse {
        this['tasks'] = tasks;
        return this;
    }
}