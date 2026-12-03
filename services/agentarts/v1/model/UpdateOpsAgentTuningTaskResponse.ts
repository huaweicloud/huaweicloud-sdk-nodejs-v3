import { OpsAgentTuningTask } from './OpsAgentTuningTask';
import { OpsAgentTuningTaskAgent } from './OpsAgentTuningTaskAgent';
import { OpsSampleDuration } from './OpsSampleDuration';
import { OpsSampleStrategy } from './OpsSampleStrategy';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';
import { OpsTuningOutput } from './OpsTuningOutput';
import { OpsTuningTarget } from './OpsTuningTarget';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateOpsAgentTuningTaskResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    public description?: string;
    public type?: UpdateOpsAgentTuningTaskResponseTypeEnum | string;
    public agent?: OpsAgentTuningTaskAgent;
    private 'agency_name'?: string;
    private 'analysis_task_id'?: string;
    public status?: UpdateOpsAgentTuningTaskResponseStatusEnum | string;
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
    public withId(id: string): UpdateOpsAgentTuningTaskResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): UpdateOpsAgentTuningTaskResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateOpsAgentTuningTaskResponse {
        this['description'] = description;
        return this;
    }
    public withType(type: UpdateOpsAgentTuningTaskResponseTypeEnum | string): UpdateOpsAgentTuningTaskResponse {
        this['type'] = type;
        return this;
    }
    public withAgent(agent: OpsAgentTuningTaskAgent): UpdateOpsAgentTuningTaskResponse {
        this['agent'] = agent;
        return this;
    }
    public withAgencyName(agencyName: string): UpdateOpsAgentTuningTaskResponse {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withAnalysisTaskId(analysisTaskId: string): UpdateOpsAgentTuningTaskResponse {
        this['analysis_task_id'] = analysisTaskId;
        return this;
    }
    public set analysisTaskId(analysisTaskId: string  | undefined) {
        this['analysis_task_id'] = analysisTaskId;
    }
    public get analysisTaskId(): string | undefined {
        return this['analysis_task_id'];
    }
    public withStatus(status: UpdateOpsAgentTuningTaskResponseStatusEnum | string): UpdateOpsAgentTuningTaskResponse {
        this['status'] = status;
        return this;
    }
    public withFailReason(failReason: string): UpdateOpsAgentTuningTaskResponse {
        this['fail_reason'] = failReason;
        return this;
    }
    public set failReason(failReason: string  | undefined) {
        this['fail_reason'] = failReason;
    }
    public get failReason(): string | undefined {
        return this['fail_reason'];
    }
    public withCreatedAt(createdAt: number): UpdateOpsAgentTuningTaskResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: number  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): number | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: number): UpdateOpsAgentTuningTaskResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: number  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): number | undefined {
        return this['updated_at'];
    }
    public withExecutedTime(executedTime: number): UpdateOpsAgentTuningTaskResponse {
        this['executed_time'] = executedTime;
        return this;
    }
    public set executedTime(executedTime: number  | undefined) {
        this['executed_time'] = executedTime;
    }
    public get executedTime(): number | undefined {
        return this['executed_time'];
    }
    public withTags(tags: Array<OpsTasksTagForTMS>): UpdateOpsAgentTuningTaskResponse {
        this['tags'] = tags;
        return this;
    }
    public withTuningTarget(tuningTarget: OpsTuningTarget): UpdateOpsAgentTuningTaskResponse {
        this['tuning_target'] = tuningTarget;
        return this;
    }
    public set tuningTarget(tuningTarget: OpsTuningTarget  | undefined) {
        this['tuning_target'] = tuningTarget;
    }
    public get tuningTarget(): OpsTuningTarget | undefined {
        return this['tuning_target'];
    }
    public withTuningOutput(tuningOutput: OpsTuningOutput): UpdateOpsAgentTuningTaskResponse {
        this['tuning_output'] = tuningOutput;
        return this;
    }
    public set tuningOutput(tuningOutput: OpsTuningOutput  | undefined) {
        this['tuning_output'] = tuningOutput;
    }
    public get tuningOutput(): OpsTuningOutput | undefined {
        return this['tuning_output'];
    }
    public withSampleDuration(sampleDuration: OpsSampleDuration): UpdateOpsAgentTuningTaskResponse {
        this['sample_duration'] = sampleDuration;
        return this;
    }
    public set sampleDuration(sampleDuration: OpsSampleDuration  | undefined) {
        this['sample_duration'] = sampleDuration;
    }
    public get sampleDuration(): OpsSampleDuration | undefined {
        return this['sample_duration'];
    }
    public withSampleStrategy(sampleStrategy: OpsSampleStrategy): UpdateOpsAgentTuningTaskResponse {
        this['sample_strategy'] = sampleStrategy;
        return this;
    }
    public set sampleStrategy(sampleStrategy: OpsSampleStrategy  | undefined) {
        this['sample_strategy'] = sampleStrategy;
    }
    public get sampleStrategy(): OpsSampleStrategy | undefined {
        return this['sample_strategy'];
    }
    public withInputTokens(inputTokens: number): UpdateOpsAgentTuningTaskResponse {
        this['input_tokens'] = inputTokens;
        return this;
    }
    public set inputTokens(inputTokens: number  | undefined) {
        this['input_tokens'] = inputTokens;
    }
    public get inputTokens(): number | undefined {
        return this['input_tokens'];
    }
    public withOutputTokens(outputTokens: number): UpdateOpsAgentTuningTaskResponse {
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
export enum UpdateOpsAgentTuningTaskResponseTypeEnum {
    TOOL = 'tool',
    SKILL = 'skill'
}
/**
    * @export
    * @enum {string}
    */
export enum UpdateOpsAgentTuningTaskResponseStatusEnum {
    DRAFT = 'draft',
    RUNNING = 'running',
    STOPPED = 'stopped',
    SUCCESS = 'success',
    FAIL = 'fail'
}
