import { OpsAgentTuningTaskAgent } from './OpsAgentTuningTaskAgent';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';


export class OpsAgentTuningTaskListInfo {
    public id?: string;
    public name?: string;
    public description?: string;
    public type?: OpsAgentTuningTaskListInfoTypeEnum | string;
    public agent?: OpsAgentTuningTaskAgent;
    private 'agency_name'?: string;
    private 'analysis_task_id'?: string;
    public status?: OpsAgentTuningTaskListInfoStatusEnum | string;
    private 'fail_reason'?: string;
    private 'created_at'?: number;
    private 'updated_at'?: number;
    private 'executed_time'?: number;
    public tags?: Array<OpsTasksTagForTMS>;
    public constructor() { 
    }
    public withId(id: string): OpsAgentTuningTaskListInfo {
        this['id'] = id;
        return this;
    }
    public withName(name: string): OpsAgentTuningTaskListInfo {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): OpsAgentTuningTaskListInfo {
        this['description'] = description;
        return this;
    }
    public withType(type: OpsAgentTuningTaskListInfoTypeEnum | string): OpsAgentTuningTaskListInfo {
        this['type'] = type;
        return this;
    }
    public withAgent(agent: OpsAgentTuningTaskAgent): OpsAgentTuningTaskListInfo {
        this['agent'] = agent;
        return this;
    }
    public withAgencyName(agencyName: string): OpsAgentTuningTaskListInfo {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withAnalysisTaskId(analysisTaskId: string): OpsAgentTuningTaskListInfo {
        this['analysis_task_id'] = analysisTaskId;
        return this;
    }
    public set analysisTaskId(analysisTaskId: string  | undefined) {
        this['analysis_task_id'] = analysisTaskId;
    }
    public get analysisTaskId(): string | undefined {
        return this['analysis_task_id'];
    }
    public withStatus(status: OpsAgentTuningTaskListInfoStatusEnum | string): OpsAgentTuningTaskListInfo {
        this['status'] = status;
        return this;
    }
    public withFailReason(failReason: string): OpsAgentTuningTaskListInfo {
        this['fail_reason'] = failReason;
        return this;
    }
    public set failReason(failReason: string  | undefined) {
        this['fail_reason'] = failReason;
    }
    public get failReason(): string | undefined {
        return this['fail_reason'];
    }
    public withCreatedAt(createdAt: number): OpsAgentTuningTaskListInfo {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: number  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): number | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: number): OpsAgentTuningTaskListInfo {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: number  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): number | undefined {
        return this['updated_at'];
    }
    public withExecutedTime(executedTime: number): OpsAgentTuningTaskListInfo {
        this['executed_time'] = executedTime;
        return this;
    }
    public set executedTime(executedTime: number  | undefined) {
        this['executed_time'] = executedTime;
    }
    public get executedTime(): number | undefined {
        return this['executed_time'];
    }
    public withTags(tags: Array<OpsTasksTagForTMS>): OpsAgentTuningTaskListInfo {
        this['tags'] = tags;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsAgentTuningTaskListInfoTypeEnum {
    TOOL = 'tool',
    SKILL = 'skill'
}
/**
    * @export
    * @enum {string}
    */
export enum OpsAgentTuningTaskListInfoStatusEnum {
    DRAFT = 'draft',
    RUNNING = 'running',
    STOPPED = 'stopped',
    SUCCESS = 'success',
    FAIL = 'fail'
}
