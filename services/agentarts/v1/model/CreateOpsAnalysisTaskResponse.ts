import { OpsAnalysisTask } from './OpsAnalysisTask';
import { OpsAnalysisTaskAgent } from './OpsAnalysisTaskAgent';
import { OpsAnalysisTaskInstanceStatusCount } from './OpsAnalysisTaskInstanceStatusCount';
import { OpsExecutionStrategy } from './OpsExecutionStrategy';
import { OpsFailureCategory } from './OpsFailureCategory';
import { OpsSampleStrategy } from './OpsSampleStrategy';
import { OpsTaskProgress } from './OpsTaskProgress';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateOpsAnalysisTaskResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    public description?: string;
    public agent?: OpsAnalysisTaskAgent;
    private 'agency_name'?: string;
    public status?: CreateOpsAnalysisTaskResponseStatusEnum | string;
    private 'created_at'?: number;
    private 'updated_at'?: number;
    private 'next_fire_time'?: number;
    public tags?: Array<OpsTasksTagForTMS>;
    public progress?: OpsTaskProgress;
    private 'execution_strategy'?: OpsExecutionStrategy;
    private 'status_count'?: OpsAnalysisTaskInstanceStatusCount;
    private 'sample_strategy'?: OpsSampleStrategy;
    public failures?: Array<OpsFailureCategory>;
    private 'input_tokens'?: number;
    private 'output_tokens'?: number;
    private 'total_session_count'?: number;
    public constructor() { 
        super();
    }
    public withId(id: string): CreateOpsAnalysisTaskResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): CreateOpsAnalysisTaskResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateOpsAnalysisTaskResponse {
        this['description'] = description;
        return this;
    }
    public withAgent(agent: OpsAnalysisTaskAgent): CreateOpsAnalysisTaskResponse {
        this['agent'] = agent;
        return this;
    }
    public withAgencyName(agencyName: string): CreateOpsAnalysisTaskResponse {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withStatus(status: CreateOpsAnalysisTaskResponseStatusEnum | string): CreateOpsAnalysisTaskResponse {
        this['status'] = status;
        return this;
    }
    public withCreatedAt(createdAt: number): CreateOpsAnalysisTaskResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: number  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): number | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: number): CreateOpsAnalysisTaskResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: number  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): number | undefined {
        return this['updated_at'];
    }
    public withNextFireTime(nextFireTime: number): CreateOpsAnalysisTaskResponse {
        this['next_fire_time'] = nextFireTime;
        return this;
    }
    public set nextFireTime(nextFireTime: number  | undefined) {
        this['next_fire_time'] = nextFireTime;
    }
    public get nextFireTime(): number | undefined {
        return this['next_fire_time'];
    }
    public withTags(tags: Array<OpsTasksTagForTMS>): CreateOpsAnalysisTaskResponse {
        this['tags'] = tags;
        return this;
    }
    public withProgress(progress: OpsTaskProgress): CreateOpsAnalysisTaskResponse {
        this['progress'] = progress;
        return this;
    }
    public withExecutionStrategy(executionStrategy: OpsExecutionStrategy): CreateOpsAnalysisTaskResponse {
        this['execution_strategy'] = executionStrategy;
        return this;
    }
    public set executionStrategy(executionStrategy: OpsExecutionStrategy  | undefined) {
        this['execution_strategy'] = executionStrategy;
    }
    public get executionStrategy(): OpsExecutionStrategy | undefined {
        return this['execution_strategy'];
    }
    public withStatusCount(statusCount: OpsAnalysisTaskInstanceStatusCount): CreateOpsAnalysisTaskResponse {
        this['status_count'] = statusCount;
        return this;
    }
    public set statusCount(statusCount: OpsAnalysisTaskInstanceStatusCount  | undefined) {
        this['status_count'] = statusCount;
    }
    public get statusCount(): OpsAnalysisTaskInstanceStatusCount | undefined {
        return this['status_count'];
    }
    public withSampleStrategy(sampleStrategy: OpsSampleStrategy): CreateOpsAnalysisTaskResponse {
        this['sample_strategy'] = sampleStrategy;
        return this;
    }
    public set sampleStrategy(sampleStrategy: OpsSampleStrategy  | undefined) {
        this['sample_strategy'] = sampleStrategy;
    }
    public get sampleStrategy(): OpsSampleStrategy | undefined {
        return this['sample_strategy'];
    }
    public withFailures(failures: Array<OpsFailureCategory>): CreateOpsAnalysisTaskResponse {
        this['failures'] = failures;
        return this;
    }
    public withInputTokens(inputTokens: number): CreateOpsAnalysisTaskResponse {
        this['input_tokens'] = inputTokens;
        return this;
    }
    public set inputTokens(inputTokens: number  | undefined) {
        this['input_tokens'] = inputTokens;
    }
    public get inputTokens(): number | undefined {
        return this['input_tokens'];
    }
    public withOutputTokens(outputTokens: number): CreateOpsAnalysisTaskResponse {
        this['output_tokens'] = outputTokens;
        return this;
    }
    public set outputTokens(outputTokens: number  | undefined) {
        this['output_tokens'] = outputTokens;
    }
    public get outputTokens(): number | undefined {
        return this['output_tokens'];
    }
    public withTotalSessionCount(totalSessionCount: number): CreateOpsAnalysisTaskResponse {
        this['total_session_count'] = totalSessionCount;
        return this;
    }
    public set totalSessionCount(totalSessionCount: number  | undefined) {
        this['total_session_count'] = totalSessionCount;
    }
    public get totalSessionCount(): number | undefined {
        return this['total_session_count'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateOpsAnalysisTaskResponseStatusEnum {
    DRAFT = 'draft',
    SCHEDULED = 'scheduled',
    RUNNING = 'running',
    PAUSED = 'paused',
    COMPLETED = 'completed',
    FAIL = 'fail',
    STOPPING = 'stopping',
    STOPPED = 'stopped'
}
