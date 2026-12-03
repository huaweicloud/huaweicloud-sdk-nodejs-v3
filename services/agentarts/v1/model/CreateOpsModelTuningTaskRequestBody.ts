import { OpsDataset } from './OpsDataset';
import { OpsLogConfig } from './OpsLogConfig';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';
import { OpsTuningParamSetting } from './OpsTuningParamSetting';
import { OpsTuningRewardSetting } from './OpsTuningRewardSetting';
import { OpsTuningTargetAgent } from './OpsTuningTargetAgent';


export class CreateOpsModelTuningTaskRequestBody {
    public name?: string;
    public description?: string;
    public agent?: OpsTuningTargetAgent;
    private 'model_name'?: string;
    private 'training_type'?: CreateOpsModelTuningTaskRequestBodyTrainingTypeEnum | string;
    private 'tuning_method'?: CreateOpsModelTuningTaskRequestBodyTuningMethodEnum | string;
    private 'reward_setting'?: OpsTuningRewardSetting;
    private 'parameter_setting'?: OpsTuningParamSetting;
    public dataset?: OpsDataset;
    private 'validation_set'?: OpsDataset;
    private 'validation_set_ratio'?: number;
    private 'train_product_path'?: string;
    private 'log_config'?: OpsLogConfig;
    private 'agency_name'?: string;
    public tags?: Array<OpsTasksTagForTMS>;
    public constructor(name?: string, agent?: OpsTuningTargetAgent, modelName?: string, rewardSetting?: OpsTuningRewardSetting, parameterSetting?: OpsTuningParamSetting, dataset?: OpsDataset, trainProductPath?: string, agencyName?: string) { 
        this['name'] = name;
        this['agent'] = agent;
        this['model_name'] = modelName;
        this['reward_setting'] = rewardSetting;
        this['parameter_setting'] = parameterSetting;
        this['dataset'] = dataset;
        this['train_product_path'] = trainProductPath;
        this['agency_name'] = agencyName;
    }
    public withName(name: string): CreateOpsModelTuningTaskRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateOpsModelTuningTaskRequestBody {
        this['description'] = description;
        return this;
    }
    public withAgent(agent: OpsTuningTargetAgent): CreateOpsModelTuningTaskRequestBody {
        this['agent'] = agent;
        return this;
    }
    public withModelName(modelName: string): CreateOpsModelTuningTaskRequestBody {
        this['model_name'] = modelName;
        return this;
    }
    public set modelName(modelName: string  | undefined) {
        this['model_name'] = modelName;
    }
    public get modelName(): string | undefined {
        return this['model_name'];
    }
    public withTrainingType(trainingType: CreateOpsModelTuningTaskRequestBodyTrainingTypeEnum | string): CreateOpsModelTuningTaskRequestBody {
        this['training_type'] = trainingType;
        return this;
    }
    public set trainingType(trainingType: CreateOpsModelTuningTaskRequestBodyTrainingTypeEnum | string  | undefined) {
        this['training_type'] = trainingType;
    }
    public get trainingType(): CreateOpsModelTuningTaskRequestBodyTrainingTypeEnum | string | undefined {
        return this['training_type'];
    }
    public withTuningMethod(tuningMethod: CreateOpsModelTuningTaskRequestBodyTuningMethodEnum | string): CreateOpsModelTuningTaskRequestBody {
        this['tuning_method'] = tuningMethod;
        return this;
    }
    public set tuningMethod(tuningMethod: CreateOpsModelTuningTaskRequestBodyTuningMethodEnum | string  | undefined) {
        this['tuning_method'] = tuningMethod;
    }
    public get tuningMethod(): CreateOpsModelTuningTaskRequestBodyTuningMethodEnum | string | undefined {
        return this['tuning_method'];
    }
    public withRewardSetting(rewardSetting: OpsTuningRewardSetting): CreateOpsModelTuningTaskRequestBody {
        this['reward_setting'] = rewardSetting;
        return this;
    }
    public set rewardSetting(rewardSetting: OpsTuningRewardSetting  | undefined) {
        this['reward_setting'] = rewardSetting;
    }
    public get rewardSetting(): OpsTuningRewardSetting | undefined {
        return this['reward_setting'];
    }
    public withParameterSetting(parameterSetting: OpsTuningParamSetting): CreateOpsModelTuningTaskRequestBody {
        this['parameter_setting'] = parameterSetting;
        return this;
    }
    public set parameterSetting(parameterSetting: OpsTuningParamSetting  | undefined) {
        this['parameter_setting'] = parameterSetting;
    }
    public get parameterSetting(): OpsTuningParamSetting | undefined {
        return this['parameter_setting'];
    }
    public withDataset(dataset: OpsDataset): CreateOpsModelTuningTaskRequestBody {
        this['dataset'] = dataset;
        return this;
    }
    public withValidationSet(validationSet: OpsDataset): CreateOpsModelTuningTaskRequestBody {
        this['validation_set'] = validationSet;
        return this;
    }
    public set validationSet(validationSet: OpsDataset  | undefined) {
        this['validation_set'] = validationSet;
    }
    public get validationSet(): OpsDataset | undefined {
        return this['validation_set'];
    }
    public withValidationSetRatio(validationSetRatio: number): CreateOpsModelTuningTaskRequestBody {
        this['validation_set_ratio'] = validationSetRatio;
        return this;
    }
    public set validationSetRatio(validationSetRatio: number  | undefined) {
        this['validation_set_ratio'] = validationSetRatio;
    }
    public get validationSetRatio(): number | undefined {
        return this['validation_set_ratio'];
    }
    public withTrainProductPath(trainProductPath: string): CreateOpsModelTuningTaskRequestBody {
        this['train_product_path'] = trainProductPath;
        return this;
    }
    public set trainProductPath(trainProductPath: string  | undefined) {
        this['train_product_path'] = trainProductPath;
    }
    public get trainProductPath(): string | undefined {
        return this['train_product_path'];
    }
    public withLogConfig(logConfig: OpsLogConfig): CreateOpsModelTuningTaskRequestBody {
        this['log_config'] = logConfig;
        return this;
    }
    public set logConfig(logConfig: OpsLogConfig  | undefined) {
        this['log_config'] = logConfig;
    }
    public get logConfig(): OpsLogConfig | undefined {
        return this['log_config'];
    }
    public withAgencyName(agencyName: string): CreateOpsModelTuningTaskRequestBody {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withTags(tags: Array<OpsTasksTagForTMS>): CreateOpsModelTuningTaskRequestBody {
        this['tags'] = tags;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateOpsModelTuningTaskRequestBodyTrainingTypeEnum {
    RL = 'rl'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateOpsModelTuningTaskRequestBodyTuningMethodEnum {
    GRPO = 'grpo'
}
