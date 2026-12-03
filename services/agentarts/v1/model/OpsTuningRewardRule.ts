

export class OpsTuningRewardRule {
    private 'function_name'?: OpsTuningRewardRuleFunctionNameEnum | string;
    public weight?: number;
    public regex?: string;
    public constructor(functionName?: string, weight?: number, regex?: string) { 
        this['function_name'] = functionName;
        this['weight'] = weight;
        this['regex'] = regex;
    }
    public withFunctionName(functionName: OpsTuningRewardRuleFunctionNameEnum | string): OpsTuningRewardRule {
        this['function_name'] = functionName;
        return this;
    }
    public set functionName(functionName: OpsTuningRewardRuleFunctionNameEnum | string  | undefined) {
        this['function_name'] = functionName;
    }
    public get functionName(): OpsTuningRewardRuleFunctionNameEnum | string | undefined {
        return this['function_name'];
    }
    public withWeight(weight: number): OpsTuningRewardRule {
        this['weight'] = weight;
        return this;
    }
    public withRegex(regex: string): OpsTuningRewardRule {
        this['regex'] = regex;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsTuningRewardRuleFunctionNameEnum {
    THINK_FORMAT_REWARD = 'think_format_reward',
    EXACT_MATCH_REWARD = 'exact_match_reward',
    MATH_CORRECTNESS_REWARD = 'math_correctness_reward'
}
