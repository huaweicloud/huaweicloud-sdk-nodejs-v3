import { EvaluationOpsModelConfig } from './EvaluationOpsModelConfig';
import { EvaluationOpsSeedDataConfig } from './EvaluationOpsSeedDataConfig';
import { EvaluationOpsTaskBaseInfo } from './EvaluationOpsTaskBaseInfo';
import { SynthesisTaskStats } from './SynthesisTaskStats';


export class EvaluationOpsSynthesisTaskSummary {
    public id?: string;
    public name?: string;
    private 'scenario_type'?: string;
    private 'scenario_name'?: string;
    private 'scenario_description'?: string;
    public stats?: Array<SynthesisTaskStats>;
    public status?: EvaluationOpsSynthesisTaskSummaryStatusEnum | string;
    private 'error_message'?: string;
    private 'is_free'?: boolean;
    private 'model_config'?: EvaluationOpsModelConfig;
    private 'seed_data'?: EvaluationOpsSeedDataConfig;
    private 'base_info'?: EvaluationOpsTaskBaseInfo;
    public constructor() { 
    }
    public withId(id: string): EvaluationOpsSynthesisTaskSummary {
        this['id'] = id;
        return this;
    }
    public withName(name: string): EvaluationOpsSynthesisTaskSummary {
        this['name'] = name;
        return this;
    }
    public withScenarioType(scenarioType: string): EvaluationOpsSynthesisTaskSummary {
        this['scenario_type'] = scenarioType;
        return this;
    }
    public set scenarioType(scenarioType: string  | undefined) {
        this['scenario_type'] = scenarioType;
    }
    public get scenarioType(): string | undefined {
        return this['scenario_type'];
    }
    public withScenarioName(scenarioName: string): EvaluationOpsSynthesisTaskSummary {
        this['scenario_name'] = scenarioName;
        return this;
    }
    public set scenarioName(scenarioName: string  | undefined) {
        this['scenario_name'] = scenarioName;
    }
    public get scenarioName(): string | undefined {
        return this['scenario_name'];
    }
    public withScenarioDescription(scenarioDescription: string): EvaluationOpsSynthesisTaskSummary {
        this['scenario_description'] = scenarioDescription;
        return this;
    }
    public set scenarioDescription(scenarioDescription: string  | undefined) {
        this['scenario_description'] = scenarioDescription;
    }
    public get scenarioDescription(): string | undefined {
        return this['scenario_description'];
    }
    public withStats(stats: Array<SynthesisTaskStats>): EvaluationOpsSynthesisTaskSummary {
        this['stats'] = stats;
        return this;
    }
    public withStatus(status: EvaluationOpsSynthesisTaskSummaryStatusEnum | string): EvaluationOpsSynthesisTaskSummary {
        this['status'] = status;
        return this;
    }
    public withErrorMessage(errorMessage: string): EvaluationOpsSynthesisTaskSummary {
        this['error_message'] = errorMessage;
        return this;
    }
    public set errorMessage(errorMessage: string  | undefined) {
        this['error_message'] = errorMessage;
    }
    public get errorMessage(): string | undefined {
        return this['error_message'];
    }
    public withIsFree(isFree: boolean): EvaluationOpsSynthesisTaskSummary {
        this['is_free'] = isFree;
        return this;
    }
    public set isFree(isFree: boolean  | undefined) {
        this['is_free'] = isFree;
    }
    public get isFree(): boolean | undefined {
        return this['is_free'];
    }
    public withModelConfig(modelConfig: EvaluationOpsModelConfig): EvaluationOpsSynthesisTaskSummary {
        this['model_config'] = modelConfig;
        return this;
    }
    public set modelConfig(modelConfig: EvaluationOpsModelConfig  | undefined) {
        this['model_config'] = modelConfig;
    }
    public get modelConfig(): EvaluationOpsModelConfig | undefined {
        return this['model_config'];
    }
    public withSeedData(seedData: EvaluationOpsSeedDataConfig): EvaluationOpsSynthesisTaskSummary {
        this['seed_data'] = seedData;
        return this;
    }
    public set seedData(seedData: EvaluationOpsSeedDataConfig  | undefined) {
        this['seed_data'] = seedData;
    }
    public get seedData(): EvaluationOpsSeedDataConfig | undefined {
        return this['seed_data'];
    }
    public withBaseInfo(baseInfo: EvaluationOpsTaskBaseInfo): EvaluationOpsSynthesisTaskSummary {
        this['base_info'] = baseInfo;
        return this;
    }
    public set baseInfo(baseInfo: EvaluationOpsTaskBaseInfo  | undefined) {
        this['base_info'] = baseInfo;
    }
    public get baseInfo(): EvaluationOpsTaskBaseInfo | undefined {
        return this['base_info'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum EvaluationOpsSynthesisTaskSummaryStatusEnum {
    PENDING = 'pending',
    RUNNING = 'running',
    COMPLETED = 'completed',
    FAILED = 'failed',
    STOPPED = 'stopped'
}
