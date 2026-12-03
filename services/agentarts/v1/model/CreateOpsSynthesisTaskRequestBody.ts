import { EvaluationOpsModelConfig } from './EvaluationOpsModelConfig';
import { EvaluationOpsSeedDataCreateConfig } from './EvaluationOpsSeedDataCreateConfig';
import { EvaluationOpsSynthesisSchema } from './EvaluationOpsSynthesisSchema';


export class CreateOpsSynthesisTaskRequestBody {
    private 'account_id'?: string;
    public name?: string;
    private 'scenario_type'?: CreateOpsSynthesisTaskRequestBodyScenarioTypeEnum | string;
    private 'scenario_description'?: string;
    public status?: CreateOpsSynthesisTaskRequestBodyStatusEnum | string;
    private 'model_config'?: EvaluationOpsModelConfig;
    private 'seed_data'?: EvaluationOpsSeedDataCreateConfig;
    public schemas?: Array<EvaluationOpsSynthesisSchema>;
    private 'sample_count'?: number;
    public constructor(name?: string, scenarioType?: string, schemas?: Array<EvaluationOpsSynthesisSchema>, sampleCount?: number) { 
        this['name'] = name;
        this['scenario_type'] = scenarioType;
        this['schemas'] = schemas;
        this['sample_count'] = sampleCount;
    }
    public withAccountId(accountId: string): CreateOpsSynthesisTaskRequestBody {
        this['account_id'] = accountId;
        return this;
    }
    public set accountId(accountId: string  | undefined) {
        this['account_id'] = accountId;
    }
    public get accountId(): string | undefined {
        return this['account_id'];
    }
    public withName(name: string): CreateOpsSynthesisTaskRequestBody {
        this['name'] = name;
        return this;
    }
    public withScenarioType(scenarioType: CreateOpsSynthesisTaskRequestBodyScenarioTypeEnum | string): CreateOpsSynthesisTaskRequestBody {
        this['scenario_type'] = scenarioType;
        return this;
    }
    public set scenarioType(scenarioType: CreateOpsSynthesisTaskRequestBodyScenarioTypeEnum | string  | undefined) {
        this['scenario_type'] = scenarioType;
    }
    public get scenarioType(): CreateOpsSynthesisTaskRequestBodyScenarioTypeEnum | string | undefined {
        return this['scenario_type'];
    }
    public withScenarioDescription(scenarioDescription: string): CreateOpsSynthesisTaskRequestBody {
        this['scenario_description'] = scenarioDescription;
        return this;
    }
    public set scenarioDescription(scenarioDescription: string  | undefined) {
        this['scenario_description'] = scenarioDescription;
    }
    public get scenarioDescription(): string | undefined {
        return this['scenario_description'];
    }
    public withStatus(status: CreateOpsSynthesisTaskRequestBodyStatusEnum | string): CreateOpsSynthesisTaskRequestBody {
        this['status'] = status;
        return this;
    }
    public withModelConfig(modelConfig: EvaluationOpsModelConfig): CreateOpsSynthesisTaskRequestBody {
        this['model_config'] = modelConfig;
        return this;
    }
    public set modelConfig(modelConfig: EvaluationOpsModelConfig  | undefined) {
        this['model_config'] = modelConfig;
    }
    public get modelConfig(): EvaluationOpsModelConfig | undefined {
        return this['model_config'];
    }
    public withSeedData(seedData: EvaluationOpsSeedDataCreateConfig): CreateOpsSynthesisTaskRequestBody {
        this['seed_data'] = seedData;
        return this;
    }
    public set seedData(seedData: EvaluationOpsSeedDataCreateConfig  | undefined) {
        this['seed_data'] = seedData;
    }
    public get seedData(): EvaluationOpsSeedDataCreateConfig | undefined {
        return this['seed_data'];
    }
    public withSchemas(schemas: Array<EvaluationOpsSynthesisSchema>): CreateOpsSynthesisTaskRequestBody {
        this['schemas'] = schemas;
        return this;
    }
    public withSampleCount(sampleCount: number): CreateOpsSynthesisTaskRequestBody {
        this['sample_count'] = sampleCount;
        return this;
    }
    public set sampleCount(sampleCount: number  | undefined) {
        this['sample_count'] = sampleCount;
    }
    public get sampleCount(): number | undefined {
        return this['sample_count'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateOpsSynthesisTaskRequestBodyScenarioTypeEnum {
    SEED_DATA = 'seed_data'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateOpsSynthesisTaskRequestBodyStatusEnum {
    PENDING = 'pending',
    RUNNING = 'running'
}
