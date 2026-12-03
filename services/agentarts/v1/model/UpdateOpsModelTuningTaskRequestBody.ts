import { OpsDataset } from './OpsDataset';
import { OpsLogConfig } from './OpsLogConfig';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';
import { OpsTuningParamSetting } from './OpsTuningParamSetting';
import { OpsTuningRewardSetting } from './OpsTuningRewardSetting';
import { OpsTuningTargetAgent } from './OpsTuningTargetAgent';


export class UpdateOpsModelTuningTaskRequestBody {
    public name?: string;
    public description?: string;
    public agent?: OpsTuningTargetAgent;
    private 'model_name'?: string;
    private 'training_type'?: UpdateOpsModelTuningTaskRequestBodyTrainingTypeEnum | string;
    private 'tuning_method'?: UpdateOpsModelTuningTaskRequestBodyTuningMethodEnum | string;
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
    public withName(name: string): UpdateOpsModelTuningTaskRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateOpsModelTuningTaskRequestBody {
        this['description'] = description;
        return this;
    }
    public withAgent(agent: OpsTuningTargetAgent): UpdateOpsModelTuningTaskRequestBody {
        this['agent'] = agent;
        return this;
    }
    public withModelName(modelName: string): UpdateOpsModelTuningTaskRequestBody {
        this['model_name'] = modelName;
        return this;
    }
    public set modelName(modelName: string  | undefined) {
        this['model_name'] = modelName;
    }
    public get modelName(): string | undefined {
        return this['model_name'];
    }
    public withTrainingType(trainingType: UpdateOpsModelTuningTaskRequestBodyTrainingTypeEnum | string): UpdateOpsModelTuningTaskRequestBody {
        this['training_type'] = trainingType;
        return this;
    }
    public set trainingType(trainingType: UpdateOpsModelTuningTaskRequestBodyTrainingTypeEnum | string  | undefined) {
        this['training_type'] = trainingType;
    }
    public get trainingType(): UpdateOpsModelTuningTaskRequestBodyTrainingTypeEnum | string | undefined {
        return this['training_type'];
    }
    public withTuningMethod(tuningMethod: UpdateOpsModelTuningTaskRequestBodyTuningMethodEnum | string): UpdateOpsModelTuningTaskRequestBody {
        this['tuning_method'] = tuningMethod;
        return this;
    }
    public set tuningMethod(tuningMethod: UpdateOpsModelTuningTaskRequestBodyTuningMethodEnum | string  | undefined) {
        this['tuning_method'] = tuningMethod;
    }
    public get tuningMethod(): UpdateOpsModelTuningTaskRequestBodyTuningMethodEnum | string | undefined {
        return this['tuning_method'];
    }
    public withRewardSetting(rewardSetting: OpsTuningRewardSetting): UpdateOpsModelTuningTaskRequestBody {
        this['reward_setting'] = rewardSetting;
        return this;
    }
    public set rewardSetting(rewardSetting: OpsTuningRewardSetting  | undefined) {
        this['reward_setting'] = rewardSetting;
    }
    public get rewardSetting(): OpsTuningRewardSetting | undefined {
        return this['reward_setting'];
    }
    public withParameterSetting(parameterSetting: OpsTuningParamSetting): UpdateOpsModelTuningTaskRequestBody {
        this['parameter_setting'] = parameterSetting;
        return this;
    }
    public set parameterSetting(parameterSetting: OpsTuningParamSetting  | undefined) {
        this['parameter_setting'] = parameterSetting;
    }
    public get parameterSetting(): OpsTuningParamSetting | undefined {
        return this['parameter_setting'];
    }
    public withDataset(dataset: OpsDataset): UpdateOpsModelTuningTaskRequestBody {
        this['dataset'] = dataset;
        return this;
    }
    public withValidationSet(validationSet: OpsDataset): UpdateOpsModelTuningTaskRequestBody {
        this['validation_set'] = validationSet;
        return this;
    }
    public set validationSet(validationSet: OpsDataset  | undefined) {
        this['validation_set'] = validationSet;
    }
    public get validationSet(): OpsDataset | undefined {
        return this['validation_set'];
    }
    public withValidationSetRatio(validationSetRatio: number): UpdateOpsModelTuningTaskRequestBody {
        this['validation_set_ratio'] = validationSetRatio;
        return this;
    }
    public set validationSetRatio(validationSetRatio: number  | undefined) {
        this['validation_set_ratio'] = validationSetRatio;
    }
    public get validationSetRatio(): number | undefined {
        return this['validation_set_ratio'];
    }
    public withTrainProductPath(trainProductPath: string): UpdateOpsModelTuningTaskRequestBody {
        this['train_product_path'] = trainProductPath;
        return this;
    }
    public set trainProductPath(trainProductPath: string  | undefined) {
        this['train_product_path'] = trainProductPath;
    }
    public get trainProductPath(): string | undefined {
        return this['train_product_path'];
    }
    public withLogConfig(logConfig: OpsLogConfig): UpdateOpsModelTuningTaskRequestBody {
        this['log_config'] = logConfig;
        return this;
    }
    public set logConfig(logConfig: OpsLogConfig  | undefined) {
        this['log_config'] = logConfig;
    }
    public get logConfig(): OpsLogConfig | undefined {
        return this['log_config'];
    }
    public withAgencyName(agencyName: string): UpdateOpsModelTuningTaskRequestBody {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withTags(tags: Array<OpsTasksTagForTMS>): UpdateOpsModelTuningTaskRequestBody {
        this['tags'] = tags;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpdateOpsModelTuningTaskRequestBodyTrainingTypeEnum {
    RL = 'rl'
}
/**
    * @export
    * @enum {string}
    */
export enum UpdateOpsModelTuningTaskRequestBodyTuningMethodEnum {
    GRPO = 'grpo'
}
