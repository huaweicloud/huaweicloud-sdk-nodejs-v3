

export class OpsTuningStepMetric {
    public step?: number;
    private 'reward_value'?: number;
    private 'eval_reward_value'?: number;
    private 'time_consume'?: number;
    private 'response_length'?: number;
    public constructor() { 
    }
    public withStep(step: number): OpsTuningStepMetric {
        this['step'] = step;
        return this;
    }
    public withRewardValue(rewardValue: number): OpsTuningStepMetric {
        this['reward_value'] = rewardValue;
        return this;
    }
    public set rewardValue(rewardValue: number  | undefined) {
        this['reward_value'] = rewardValue;
    }
    public get rewardValue(): number | undefined {
        return this['reward_value'];
    }
    public withEvalRewardValue(evalRewardValue: number): OpsTuningStepMetric {
        this['eval_reward_value'] = evalRewardValue;
        return this;
    }
    public set evalRewardValue(evalRewardValue: number  | undefined) {
        this['eval_reward_value'] = evalRewardValue;
    }
    public get evalRewardValue(): number | undefined {
        return this['eval_reward_value'];
    }
    public withTimeConsume(timeConsume: number): OpsTuningStepMetric {
        this['time_consume'] = timeConsume;
        return this;
    }
    public set timeConsume(timeConsume: number  | undefined) {
        this['time_consume'] = timeConsume;
    }
    public get timeConsume(): number | undefined {
        return this['time_consume'];
    }
    public withResponseLength(responseLength: number): OpsTuningStepMetric {
        this['response_length'] = responseLength;
        return this;
    }
    public set responseLength(responseLength: number  | undefined) {
        this['response_length'] = responseLength;
    }
    public get responseLength(): number | undefined {
        return this['response_length'];
    }
}