import { OpsAgentTuningTask } from './OpsAgentTuningTask';
import { OpsAgentTuningTaskAgent } from './OpsAgentTuningTaskAgent';
import { OpsSampleDuration } from './OpsSampleDuration';
import { OpsSampleStrategy } from './OpsSampleStrategy';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';
import { OpsTuningOutput } from './OpsTuningOutput';
import { OpsTuningTarget } from './OpsTuningTarget';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateOpsAgentTuningTaskResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    public description?: string;
    public type?: CreateOpsAgentTuningTaskResponseTypeEnum | string;
    public agent?: OpsAgentTuningTaskAgent;
    private 'agency_name'?: string;
    private 'analysis_task_id'?: string;
    public status?: CreateOpsAgentTuningTaskResponseStatusEnum | string;
    private 'fail_reason'?: string;
    private 'created_at'?: number;
    private 'updated_at'?: number;
    private 'executed_time'?: number;
    public tags?: Array<OpsTasksTagForTMS>;
    private 'tuning_target'?: OpsTuningTarget;
    private 'tuning_output'?: OpsTuningOutput;
    private 'sample_duration'?: OpsSampleDuration;
    private 'sample_strategy'?: OpsSampleStrategy;
    private 'input_tokens'?: number;
    private 'output_tokens'?: number;
    public constructor() { 
        super();
    }
    public withId(id: string): CreateOpsAgentTuningTaskResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): CreateOpsAgentTuningTaskResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateOpsAgentTuningTaskResponse {
        this['description'] = description;
        return this;
    }
    public withType(type: CreateOpsAgentTuningTaskResponseTypeEnum | string): CreateOpsAgentTuningTaskResponse {
        this['type'] = type;
        return this;
    }
    public withAgent(agent: OpsAgentTuningTaskAgent): CreateOpsAgentTuningTaskResponse {
        this['agent'] = agent;
        return this;
    }
    public withAgencyName(agencyName: string): CreateOpsAgentTuningTaskResponse {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withAnalysisTaskId(analysisTaskId: string): CreateOpsAgentTuningTaskResponse {
        this['analysis_task_id'] = analysisTaskId;
        return this;
    }
    public set analysisTaskId(analysisTaskId: string  | undefined) {
        this['analysis_task_id'] = analysisTaskId;
    }
    public get analysisTaskId(): string | undefined {
        return this['analysis_task_id'];
    }
    public withStatus(status: CreateOpsAgentTuningTaskResponseStatusEnum | string): CreateOpsAgentTuningTaskResponse {
        this['status'] = status;
        return this;
    }
    public withFailReason(failReason: string): CreateOpsAgentTuningTaskResponse {
        this['fail_reason'] = failReason;
        return this;
    }
    public set failReason(failReason: string  | undefined) {
        this['fail_reason'] = failReason;
    }
    public get failReason(): string | undefined {
        return this['fail_reason'];
    }
    public withCreatedAt(createdAt: number): CreateOpsAgentTuningTaskResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: number  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): number | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: number): CreateOpsAgentTuningTaskResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: number  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): number | undefined {
        return this['updated_at'];
    }
    public withExecutedTime(executedTime: number): CreateOpsAgentTuningTaskResponse {
        this['executed_time'] = executedTime;
        return this;
    }
    public set executedTime(executedTime: number  | undefined) {
        this['executed_time'] = executedTime;
    }
    public get executedTime(): number | undefined {
        return this['executed_time'];
    }
    public withTags(tags: Array<OpsTasksTagForTMS>): CreateOpsAgentTuningTaskResponse {
        this['tags'] = tags;
        return this;
    }
    public withTuningTarget(tuningTarget: OpsTuningTarget): CreateOpsAgentTuningTaskResponse {
        this['tuning_target'] = tuningTarget;
        return this;
    }
    public set tuningTarget(tuningTarget: OpsTuningTarget  | undefined) {
        this['tuning_target'] = tuningTarget;
    }
    public get tuningTarget(): OpsTuningTarget | undefined {
        return this['tuning_target'];
    }
    public withTuningOutput(tuningOutput: OpsTuningOutput): CreateOpsAgentTuningTaskResponse {
        this['tuning_output'] = tuningOutput;
        return this;
    }
    public set tuningOutput(tuningOutput: OpsTuningOutput  | undefined) {
        this['tuning_output'] = tuningOutput;
    }
    public get tuningOutput(): OpsTuningOutput | undefined {
        return this['tuning_output'];
    }
    public withSampleDuration(sampleDuration: OpsSampleDuration): CreateOpsAgentTuningTaskResponse {
        this['sample_duration'] = sampleDuration;
        return this;
    }
    public set sampleDuration(sampleDuration: OpsSampleDuration  | undefined) {
        this['sample_duration'] = sampleDuration;
    }
    public get sampleDuration(): OpsSampleDuration | undefined {
        return this['sample_duration'];
    }
    public withSampleStrategy(sampleStrategy: OpsSampleStrategy): CreateOpsAgentTuningTaskResponse {
        this['sample_strategy'] = sampleStrategy;
        return this;
    }
    public set sampleStrategy(sampleStrategy: OpsSampleStrategy  | undefined) {
        this['sample_strategy'] = sampleStrategy;
    }
    public get sampleStrategy(): OpsSampleStrategy | undefined {
        return this['sample_strategy'];
    }
    public withInputTokens(inputTokens: number): CreateOpsAgentTuningTaskResponse {
        this['input_tokens'] = inputTokens;
        return this;
    }
    public set inputTokens(inputTokens: number  | undefined) {
        this['input_tokens'] = inputTokens;
    }
    public get inputTokens(): number | undefined {
        return this['input_tokens'];
    }
    public withOutputTokens(outputTokens: number): CreateOpsAgentTuningTaskResponse {
        this['output_tokens'] = outputTokens;
        return this;
    }
    public set outputTokens(outputTokens: number  | undefined) {
        this['output_tokens'] = outputTokens;
    }
    public get outputTokens(): number | undefined {
        return this['output_tokens'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateOpsAgentTuningTaskResponseTypeEnum {
    TOOL = 'tool',
    SKILL = 'skill'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateOpsAgentTuningTaskResponseStatusEnum {
    DRAFT = 'draft',
    RUNNING = 'running',
    STOPPED = 'stopped',
    SUCCESS = 'success',
    FAIL = 'fail'
}
