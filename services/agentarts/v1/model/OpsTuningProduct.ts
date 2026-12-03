

export class OpsTuningProduct {
    public id?: string;
    public name?: string;
    public epoch?: number;
    public step?: number;
    private 'reward_value'?: number;
    private 'eval_reward_value'?: number;
    private 'response_length'?: number;
    public url?: string;
    private 'created_at'?: number;
    public status?: OpsTuningProductStatusEnum | string;
    private 'fail_reason'?: string;
    public constructor() { 
    }
    public withId(id: string): OpsTuningProduct {
        this['id'] = id;
        return this;
    }
    public withName(name: string): OpsTuningProduct {
        this['name'] = name;
        return this;
    }
    public withEpoch(epoch: number): OpsTuningProduct {
        this['epoch'] = epoch;
        return this;
    }
    public withStep(step: number): OpsTuningProduct {
        this['step'] = step;
        return this;
    }
    public withRewardValue(rewardValue: number): OpsTuningProduct {
        this['reward_value'] = rewardValue;
        return this;
    }
    public set rewardValue(rewardValue: number  | undefined) {
        this['reward_value'] = rewardValue;
    }
    public get rewardValue(): number | undefined {
        return this['reward_value'];
    }
    public withEvalRewardValue(evalRewardValue: number): OpsTuningProduct {
        this['eval_reward_value'] = evalRewardValue;
        return this;
    }
    public set evalRewardValue(evalRewardValue: number  | undefined) {
        this['eval_reward_value'] = evalRewardValue;
    }
    public get evalRewardValue(): number | undefined {
        return this['eval_reward_value'];
    }
    public withResponseLength(responseLength: number): OpsTuningProduct {
        this['response_length'] = responseLength;
        return this;
    }
    public set responseLength(responseLength: number  | undefined) {
        this['response_length'] = responseLength;
    }
    public get responseLength(): number | undefined {
        return this['response_length'];
    }
    public withUrl(url: string): OpsTuningProduct {
        this['url'] = url;
        return this;
    }
    public withCreatedAt(createdAt: number): OpsTuningProduct {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: number  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): number | undefined {
        return this['created_at'];
    }
    public withStatus(status: OpsTuningProductStatusEnum | string): OpsTuningProduct {
        this['status'] = status;
        return this;
    }
    public withFailReason(failReason: string): OpsTuningProduct {
        this['fail_reason'] = failReason;
        return this;
    }
    public set failReason(failReason: string  | undefined) {
        this['fail_reason'] = failReason;
    }
    public get failReason(): string | undefined {
        return this['fail_reason'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsTuningProductStatusEnum {
    UPLOADED = 'uploaded',
    UPLOADING = 'uploading',
    FAILED = 'failed'
}
