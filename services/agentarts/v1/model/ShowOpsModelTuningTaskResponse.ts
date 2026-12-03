import { OpsDatasetInfo } from './OpsDatasetInfo';
import { OpsFailDetail } from './OpsFailDetail';
import { OpsLogConfigInfo } from './OpsLogConfigInfo';
import { OpsModelTuningTask } from './OpsModelTuningTask';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';
import { OpsTuningParamSetting } from './OpsTuningParamSetting';
import { OpsTuningRewardSetting } from './OpsTuningRewardSetting';
import { OpsTuningTargetAgent } from './OpsTuningTargetAgent';
import { OpsTuningTrainAgent } from './OpsTuningTrainAgent';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsModelTuningTaskResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    public description?: string;
    public agent?: OpsTuningTargetAgent;
    private 'model_name'?: string;
    private 'train_agent'?: OpsTuningTrainAgent;
    private 'training_type'?: ShowOpsModelTuningTaskResponseTrainingTypeEnum | string;
    private 'tuning_method'?: ShowOpsModelTuningTaskResponseTuningMethodEnum | string;
    private 'reward_setting'?: OpsTuningRewardSetting;
    private 'parameter_setting'?: OpsTuningParamSetting;
    public dataset?: OpsDatasetInfo;
    private 'validation_set'?: OpsDatasetInfo;
    private 'validation_set_ratio'?: number;
    private 'train_product_path'?: string;
    private 'log_config'?: OpsLogConfigInfo;
    private 'agency_name'?: string;
    public status?: ShowOpsModelTuningTaskResponseStatusEnum | string;
    private 'fail_detail'?: OpsFailDetail;
    public progress?: number;
    private 'created_at'?: number;
    private 'updated_at'?: number;
    private 'executed_at'?: number;
    private 'end_at'?: number;
    private 'executed_time'?: number;
    public tags?: Array<OpsTasksTagForTMS>;
    public constructor() { 
        super();
    }
    public withId(id: string): ShowOpsModelTuningTaskResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): ShowOpsModelTuningTaskResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): ShowOpsModelTuningTaskResponse {
        this['description'] = description;
        return this;
    }
    public withAgent(agent: OpsTuningTargetAgent): ShowOpsModelTuningTaskResponse {
        this['agent'] = agent;
        return this;
    }
    public withModelName(modelName: string): ShowOpsModelTuningTaskResponse {
        this['model_name'] = modelName;
        return this;
    }
    public set modelName(modelName: string  | undefined) {
        this['model_name'] = modelName;
    }
    public get modelName(): string | undefined {
        return this['model_name'];
    }
    public withTrainAgent(trainAgent: OpsTuningTrainAgent): ShowOpsModelTuningTaskResponse {
        this['train_agent'] = trainAgent;
        return this;
    }
    public set trainAgent(trainAgent: OpsTuningTrainAgent  | undefined) {
        this['train_agent'] = trainAgent;
    }
    public get trainAgent(): OpsTuningTrainAgent | undefined {
        return this['train_agent'];
    }
    public withTrainingType(trainingType: ShowOpsModelTuningTaskResponseTrainingTypeEnum | string): ShowOpsModelTuningTaskResponse {
        this['training_type'] = trainingType;
        return this;
    }
    public set trainingType(trainingType: ShowOpsModelTuningTaskResponseTrainingTypeEnum | string  | undefined) {
        this['training_type'] = trainingType;
    }
    public get trainingType(): ShowOpsModelTuningTaskResponseTrainingTypeEnum | string | undefined {
        return this['training_type'];
    }
    public withTuningMethod(tuningMethod: ShowOpsModelTuningTaskResponseTuningMethodEnum | string): ShowOpsModelTuningTaskResponse {
        this['tuning_method'] = tuningMethod;
        return this;
    }
    public set tuningMethod(tuningMethod: ShowOpsModelTuningTaskResponseTuningMethodEnum | string  | undefined) {
        this['tuning_method'] = tuningMethod;
    }
    public get tuningMethod(): ShowOpsModelTuningTaskResponseTuningMethodEnum | string | undefined {
        return this['tuning_method'];
    }
    public withRewardSetting(rewardSetting: OpsTuningRewardSetting): ShowOpsModelTuningTaskResponse {
        this['reward_setting'] = rewardSetting;
        return this;
    }
    public set rewardSetting(rewardSetting: OpsTuningRewardSetting  | undefined) {
        this['reward_setting'] = rewardSetting;
    }
    public get rewardSetting(): OpsTuningRewardSetting | undefined {
        return this['reward_setting'];
    }
    public withParameterSetting(parameterSetting: OpsTuningParamSetting): ShowOpsModelTuningTaskResponse {
        this['parameter_setting'] = parameterSetting;
        return this;
    }
    public set parameterSetting(parameterSetting: OpsTuningParamSetting  | undefined) {
        this['parameter_setting'] = parameterSetting;
    }
    public get parameterSetting(): OpsTuningParamSetting | undefined {
        return this['parameter_setting'];
    }
    public withDataset(dataset: OpsDatasetInfo): ShowOpsModelTuningTaskResponse {
        this['dataset'] = dataset;
        return this;
    }
    public withValidationSet(validationSet: OpsDatasetInfo): ShowOpsModelTuningTaskResponse {
        this['validation_set'] = validationSet;
        return this;
    }
    public set validationSet(validationSet: OpsDatasetInfo  | undefined) {
        this['validation_set'] = validationSet;
    }
    public get validationSet(): OpsDatasetInfo | undefined {
        return this['validation_set'];
    }
    public withValidationSetRatio(validationSetRatio: number): ShowOpsModelTuningTaskResponse {
        this['validation_set_ratio'] = validationSetRatio;
        return this;
    }
    public set validationSetRatio(validationSetRatio: number  | undefined) {
        this['validation_set_ratio'] = validationSetRatio;
    }
    public get validationSetRatio(): number | undefined {
        return this['validation_set_ratio'];
    }
    public withTrainProductPath(trainProductPath: string): ShowOpsModelTuningTaskResponse {
        this['train_product_path'] = trainProductPath;
        return this;
    }
    public set trainProductPath(trainProductPath: string  | undefined) {
        this['train_product_path'] = trainProductPath;
    }
    public get trainProductPath(): string | undefined {
        return this['train_product_path'];
    }
    public withLogConfig(logConfig: OpsLogConfigInfo): ShowOpsModelTuningTaskResponse {
        this['log_config'] = logConfig;
        return this;
    }
    public set logConfig(logConfig: OpsLogConfigInfo  | undefined) {
        this['log_config'] = logConfig;
    }
    public get logConfig(): OpsLogConfigInfo | undefined {
        return this['log_config'];
    }
    public withAgencyName(agencyName: string): ShowOpsModelTuningTaskResponse {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withStatus(status: ShowOpsModelTuningTaskResponseStatusEnum | string): ShowOpsModelTuningTaskResponse {
        this['status'] = status;
        return this;
    }
    public withFailDetail(failDetail: OpsFailDetail): ShowOpsModelTuningTaskResponse {
        this['fail_detail'] = failDetail;
        return this;
    }
    public set failDetail(failDetail: OpsFailDetail  | undefined) {
        this['fail_detail'] = failDetail;
    }
    public get failDetail(): OpsFailDetail | undefined {
        return this['fail_detail'];
    }
    public withProgress(progress: number): ShowOpsModelTuningTaskResponse {
        this['progress'] = progress;
        return this;
    }
    public withCreatedAt(createdAt: number): ShowOpsModelTuningTaskResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: number  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): number | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: number): ShowOpsModelTuningTaskResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: number  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): number | undefined {
        return this['updated_at'];
    }
    public withExecutedAt(executedAt: number): ShowOpsModelTuningTaskResponse {
        this['executed_at'] = executedAt;
        return this;
    }
    public set executedAt(executedAt: number  | undefined) {
        this['executed_at'] = executedAt;
    }
    public get executedAt(): number | undefined {
        return this['executed_at'];
    }
    public withEndAt(endAt: number): ShowOpsModelTuningTaskResponse {
        this['end_at'] = endAt;
        return this;
    }
    public set endAt(endAt: number  | undefined) {
        this['end_at'] = endAt;
    }
    public get endAt(): number | undefined {
        return this['end_at'];
    }
    public withExecutedTime(executedTime: number): ShowOpsModelTuningTaskResponse {
        this['executed_time'] = executedTime;
        return this;
    }
    public set executedTime(executedTime: number  | undefined) {
        this['executed_time'] = executedTime;
    }
    public get executedTime(): number | undefined {
        return this['executed_time'];
    }
    public withTags(tags: Array<OpsTasksTagForTMS>): ShowOpsModelTuningTaskResponse {
        this['tags'] = tags;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowOpsModelTuningTaskResponseTrainingTypeEnum {
    RL = 'rl'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowOpsModelTuningTaskResponseTuningMethodEnum {
    GRPO = 'grpo'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowOpsModelTuningTaskResponseStatusEnum {
    DRAFT = 'draft',
    TRAINING = 'training',
    STOPPED = 'stopped',
    SUCCESS = 'success',
    FAIL = 'fail',
    DELETING = 'deleting',
    STOPPING = 'stopping'
}
