import { OpsTuningRewardRule } from './OpsTuningRewardRule';


export class OpsTuningRewardSetting {
    private 'reward_type'?: OpsTuningRewardSettingRewardTypeEnum | string;
    private 'model_name'?: string;
    private 'apikey_credential_provider'?: string;
    public rubric?: string;
    public rules?: Array<OpsTuningRewardRule>;
    private 'code_interpreter_id'?: string;
    public code?: string;
    public constructor(rewardType?: string) { 
        this['reward_type'] = rewardType;
    }
    public withRewardType(rewardType: OpsTuningRewardSettingRewardTypeEnum | string): OpsTuningRewardSetting {
        this['reward_type'] = rewardType;
        return this;
    }
    public set rewardType(rewardType: OpsTuningRewardSettingRewardTypeEnum | string  | undefined) {
        this['reward_type'] = rewardType;
    }
    public get rewardType(): OpsTuningRewardSettingRewardTypeEnum | string | undefined {
        return this['reward_type'];
    }
    public withModelName(modelName: string): OpsTuningRewardSetting {
        this['model_name'] = modelName;
        return this;
    }
    public set modelName(modelName: string  | undefined) {
        this['model_name'] = modelName;
    }
    public get modelName(): string | undefined {
        return this['model_name'];
    }
    public withApikeyCredentialProvider(apikeyCredentialProvider: string): OpsTuningRewardSetting {
        this['apikey_credential_provider'] = apikeyCredentialProvider;
        return this;
    }
    public set apikeyCredentialProvider(apikeyCredentialProvider: string  | undefined) {
        this['apikey_credential_provider'] = apikeyCredentialProvider;
    }
    public get apikeyCredentialProvider(): string | undefined {
        return this['apikey_credential_provider'];
    }
    public withRubric(rubric: string): OpsTuningRewardSetting {
        this['rubric'] = rubric;
        return this;
    }
    public withRules(rules: Array<OpsTuningRewardRule>): OpsTuningRewardSetting {
        this['rules'] = rules;
        return this;
    }
    public withCodeInterpreterId(codeInterpreterId: string): OpsTuningRewardSetting {
        this['code_interpreter_id'] = codeInterpreterId;
        return this;
    }
    public set codeInterpreterId(codeInterpreterId: string  | undefined) {
        this['code_interpreter_id'] = codeInterpreterId;
    }
    public get codeInterpreterId(): string | undefined {
        return this['code_interpreter_id'];
    }
    public withCode(code: string): OpsTuningRewardSetting {
        this['code'] = code;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsTuningRewardSettingRewardTypeEnum {
    RULE = 'rule',
    GENERATIVE = 'generative',
    CODE = 'code'
}
