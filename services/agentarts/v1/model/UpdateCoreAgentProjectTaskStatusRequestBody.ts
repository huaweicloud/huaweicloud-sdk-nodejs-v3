import { CoreAgentProjectTaskSubtask } from './CoreAgentProjectTaskSubtask';


export class UpdateCoreAgentProjectTaskStatusRequestBody {
    public status?: UpdateCoreAgentProjectTaskStatusRequestBodyStatusEnum | string;
    private 'abnormal_reason'?: string;
    public subtasks?: Array<CoreAgentProjectTaskSubtask>;
    public constructor(status?: string) { 
        this['status'] = status;
    }
    public withStatus(status: UpdateCoreAgentProjectTaskStatusRequestBodyStatusEnum | string): UpdateCoreAgentProjectTaskStatusRequestBody {
        this['status'] = status;
        return this;
    }
    public withAbnormalReason(abnormalReason: string): UpdateCoreAgentProjectTaskStatusRequestBody {
        this['abnormal_reason'] = abnormalReason;
        return this;
    }
    public set abnormalReason(abnormalReason: string  | undefined) {
        this['abnormal_reason'] = abnormalReason;
    }
    public get abnormalReason(): string | undefined {
        return this['abnormal_reason'];
    }
    public withSubtasks(subtasks: Array<CoreAgentProjectTaskSubtask>): UpdateCoreAgentProjectTaskStatusRequestBody {
        this['subtasks'] = subtasks;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpdateCoreAgentProjectTaskStatusRequestBodyStatusEnum {
    RUNNING = 'RUNNING',
    ABNORMAL = 'ABNORMAL',
    COMPLETED = 'COMPLETED',
    FAILED = 'FAILED',
    STOPPED = 'STOPPED'
}
