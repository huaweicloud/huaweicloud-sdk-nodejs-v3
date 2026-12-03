import { EvaluationOpsModelConfig } from './EvaluationOpsModelConfig';
import { EvaluationOpsSeedDataConfig } from './EvaluationOpsSeedDataConfig';
import { EvaluationOpsSynthesisSchema } from './EvaluationOpsSynthesisSchema';
import { EvaluationOpsSynthesisStats } from './EvaluationOpsSynthesisStats';
import { EvaluationOpsTaskBaseInfo } from './EvaluationOpsTaskBaseInfo';
import { EvaluationOpsTokenUsage } from './EvaluationOpsTokenUsage';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsSynthesisTaskResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    private 'scenario_type'?: string;
    private 'scenario_name'?: string;
    private 'scenario_description'?: string;
    public status?: ShowOpsSynthesisTaskResponseStatusEnum | string;
    public stats?: EvaluationOpsSynthesisStats;
    public usage?: EvaluationOpsTokenUsage;
    private 'model_config'?: EvaluationOpsModelConfig;
    private 'seed_data'?: EvaluationOpsSeedDataConfig;
    public schemas?: Array<EvaluationOpsSynthesisSchema>;
    private 'base_info'?: EvaluationOpsTaskBaseInfo;
    private 'error_message'?: string;
    private 'is_free'?: boolean;
    public constructor() { 
        super();
    }
    public withId(id: string): ShowOpsSynthesisTaskResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): ShowOpsSynthesisTaskResponse {
        this['name'] = name;
        return this;
    }
    public withScenarioType(scenarioType: string): ShowOpsSynthesisTaskResponse {
        this['scenario_type'] = scenarioType;
        return this;
    }
    public set scenarioType(scenarioType: string  | undefined) {
        this['scenario_type'] = scenarioType;
    }
    public get scenarioType(): string | undefined {
        return this['scenario_type'];
    }
    public withScenarioName(scenarioName: string): ShowOpsSynthesisTaskResponse {
        this['scenario_name'] = scenarioName;
        return this;
    }
    public set scenarioName(scenarioName: string  | undefined) {
        this['scenario_name'] = scenarioName;
    }
    public get scenarioName(): string | undefined {
        return this['scenario_name'];
    }
    public withScenarioDescription(scenarioDescription: string): ShowOpsSynthesisTaskResponse {
        this['scenario_description'] = scenarioDescription;
        return this;
    }
    public set scenarioDescription(scenarioDescription: string  | undefined) {
        this['scenario_description'] = scenarioDescription;
    }
    public get scenarioDescription(): string | undefined {
        return this['scenario_description'];
    }
    public withStatus(status: ShowOpsSynthesisTaskResponseStatusEnum | string): ShowOpsSynthesisTaskResponse {
        this['status'] = status;
        return this;
    }
    public withStats(stats: EvaluationOpsSynthesisStats): ShowOpsSynthesisTaskResponse {
        this['stats'] = stats;
        return this;
    }
    public withUsage(usage: EvaluationOpsTokenUsage): ShowOpsSynthesisTaskResponse {
        this['usage'] = usage;
        return this;
    }
    public withModelConfig(modelConfig: EvaluationOpsModelConfig): ShowOpsSynthesisTaskResponse {
        this['model_config'] = modelConfig;
        return this;
    }
    public set modelConfig(modelConfig: EvaluationOpsModelConfig  | undefined) {
        this['model_config'] = modelConfig;
    }
    public get modelConfig(): EvaluationOpsModelConfig | undefined {
        return this['model_config'];
    }
    public withSeedData(seedData: EvaluationOpsSeedDataConfig): ShowOpsSynthesisTaskResponse {
        this['seed_data'] = seedData;
        return this;
    }
    public set seedData(seedData: EvaluationOpsSeedDataConfig  | undefined) {
        this['seed_data'] = seedData;
    }
    public get seedData(): EvaluationOpsSeedDataConfig | undefined {
        return this['seed_data'];
    }
    public withSchemas(schemas: Array<EvaluationOpsSynthesisSchema>): ShowOpsSynthesisTaskResponse {
        this['schemas'] = schemas;
        return this;
    }
    public withBaseInfo(baseInfo: EvaluationOpsTaskBaseInfo): ShowOpsSynthesisTaskResponse {
        this['base_info'] = baseInfo;
        return this;
    }
    public set baseInfo(baseInfo: EvaluationOpsTaskBaseInfo  | undefined) {
        this['base_info'] = baseInfo;
    }
    public get baseInfo(): EvaluationOpsTaskBaseInfo | undefined {
        return this['base_info'];
    }
    public withErrorMessage(errorMessage: string): ShowOpsSynthesisTaskResponse {
        this['error_message'] = errorMessage;
        return this;
    }
    public set errorMessage(errorMessage: string  | undefined) {
        this['error_message'] = errorMessage;
    }
    public get errorMessage(): string | undefined {
        return this['error_message'];
    }
    public withIsFree(isFree: boolean): ShowOpsSynthesisTaskResponse {
        this['is_free'] = isFree;
        return this;
    }
    public set isFree(isFree: boolean  | undefined) {
        this['is_free'] = isFree;
    }
    public get isFree(): boolean | undefined {
        return this['is_free'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowOpsSynthesisTaskResponseStatusEnum {
    PENDING = 'pending',
    RUNNING = 'running',
    COMPLETED = 'completed',
    FAILED = 'failed',
    STOPPED = 'stopped'
}
