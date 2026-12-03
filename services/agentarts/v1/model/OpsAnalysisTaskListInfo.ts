import { OpsAnalysisTaskAgent } from './OpsAnalysisTaskAgent';
import { OpsAnalysisTaskInstanceStatusCount } from './OpsAnalysisTaskInstanceStatusCount';
import { OpsExecutionStrategy } from './OpsExecutionStrategy';
import { OpsTaskProgress } from './OpsTaskProgress';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';


export class OpsAnalysisTaskListInfo {
    public id?: string;
    public name?: string;
    public description?: string;
    public agent?: OpsAnalysisTaskAgent;
    private 'agency_name'?: string;
    public status?: OpsAnalysisTaskListInfoStatusEnum | string;
    private 'created_at'?: number;
    private 'updated_at'?: number;
    private 'next_fire_time'?: number;
    public tags?: Array<OpsTasksTagForTMS>;
    public progress?: OpsTaskProgress;
    private 'execution_strategy'?: OpsExecutionStrategy;
    private 'status_count'?: OpsAnalysisTaskInstanceStatusCount;
    public constructor() { 
    }
    public withId(id: string): OpsAnalysisTaskListInfo {
        this['id'] = id;
        return this;
    }
    public withName(name: string): OpsAnalysisTaskListInfo {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): OpsAnalysisTaskListInfo {
        this['description'] = description;
        return this;
    }
    public withAgent(agent: OpsAnalysisTaskAgent): OpsAnalysisTaskListInfo {
        this['agent'] = agent;
        return this;
    }
    public withAgencyName(agencyName: string): OpsAnalysisTaskListInfo {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withStatus(status: OpsAnalysisTaskListInfoStatusEnum | string): OpsAnalysisTaskListInfo {
        this['status'] = status;
        return this;
    }
    public withCreatedAt(createdAt: number): OpsAnalysisTaskListInfo {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: number  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): number | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: number): OpsAnalysisTaskListInfo {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: number  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): number | undefined {
        return this['updated_at'];
    }
    public withNextFireTime(nextFireTime: number): OpsAnalysisTaskListInfo {
        this['next_fire_time'] = nextFireTime;
        return this;
    }
    public set nextFireTime(nextFireTime: number  | undefined) {
        this['next_fire_time'] = nextFireTime;
    }
    public get nextFireTime(): number | undefined {
        return this['next_fire_time'];
    }
    public withTags(tags: Array<OpsTasksTagForTMS>): OpsAnalysisTaskListInfo {
        this['tags'] = tags;
        return this;
    }
    public withProgress(progress: OpsTaskProgress): OpsAnalysisTaskListInfo {
        this['progress'] = progress;
        return this;
    }
    public withExecutionStrategy(executionStrategy: OpsExecutionStrategy): OpsAnalysisTaskListInfo {
        this['execution_strategy'] = executionStrategy;
        return this;
    }
    public set executionStrategy(executionStrategy: OpsExecutionStrategy  | undefined) {
        this['execution_strategy'] = executionStrategy;
    }
    public get executionStrategy(): OpsExecutionStrategy | undefined {
        return this['execution_strategy'];
    }
    public withStatusCount(statusCount: OpsAnalysisTaskInstanceStatusCount): OpsAnalysisTaskListInfo {
        this['status_count'] = statusCount;
        return this;
    }
    public set statusCount(statusCount: OpsAnalysisTaskInstanceStatusCount  | undefined) {
        this['status_count'] = statusCount;
    }
    public get statusCount(): OpsAnalysisTaskInstanceStatusCount | undefined {
        return this['status_count'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsAnalysisTaskListInfoStatusEnum {
    DRAFT = 'draft',
    SCHEDULED = 'scheduled',
    RUNNING = 'running',
    PAUSED = 'paused',
    COMPLETED = 'completed',
    FAIL = 'fail',
    STOPPING = 'stopping',
    STOPPED = 'stopped'
}
