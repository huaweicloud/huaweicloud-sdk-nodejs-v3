

export class OpsTuningParamSetting {
    private 'actor_optimizer_lr'?: string;
    private 'train_batch_size'?: number;
    private 'rollout_num'?: number;
    private 'epoch_num'?: number;
    private 'max_length'?: number;
    private 'ckpt_save_step'?: number;
    public constructor(actorOptimizerLr?: string, trainBatchSize?: number, rolloutNum?: number, epochNum?: number, maxLength?: number, ckptSaveStep?: number) { 
        this['actor_optimizer_lr'] = actorOptimizerLr;
        this['train_batch_size'] = trainBatchSize;
        this['rollout_num'] = rolloutNum;
        this['epoch_num'] = epochNum;
        this['max_length'] = maxLength;
        this['ckpt_save_step'] = ckptSaveStep;
    }
    public withActorOptimizerLr(actorOptimizerLr: string): OpsTuningParamSetting {
        this['actor_optimizer_lr'] = actorOptimizerLr;
        return this;
    }
    public set actorOptimizerLr(actorOptimizerLr: string  | undefined) {
        this['actor_optimizer_lr'] = actorOptimizerLr;
    }
    public get actorOptimizerLr(): string | undefined {
        return this['actor_optimizer_lr'];
    }
    public withTrainBatchSize(trainBatchSize: number): OpsTuningParamSetting {
        this['train_batch_size'] = trainBatchSize;
        return this;
    }
    public set trainBatchSize(trainBatchSize: number  | undefined) {
        this['train_batch_size'] = trainBatchSize;
    }
    public get trainBatchSize(): number | undefined {
        return this['train_batch_size'];
    }
    public withRolloutNum(rolloutNum: number): OpsTuningParamSetting {
        this['rollout_num'] = rolloutNum;
        return this;
    }
    public set rolloutNum(rolloutNum: number  | undefined) {
        this['rollout_num'] = rolloutNum;
    }
    public get rolloutNum(): number | undefined {
        return this['rollout_num'];
    }
    public withEpochNum(epochNum: number): OpsTuningParamSetting {
        this['epoch_num'] = epochNum;
        return this;
    }
    public set epochNum(epochNum: number  | undefined) {
        this['epoch_num'] = epochNum;
    }
    public get epochNum(): number | undefined {
        return this['epoch_num'];
    }
    public withMaxLength(maxLength: number): OpsTuningParamSetting {
        this['max_length'] = maxLength;
        return this;
    }
    public set maxLength(maxLength: number  | undefined) {
        this['max_length'] = maxLength;
    }
    public get maxLength(): number | undefined {
        return this['max_length'];
    }
    public withCkptSaveStep(ckptSaveStep: number): OpsTuningParamSetting {
        this['ckpt_save_step'] = ckptSaveStep;
        return this;
    }
    public set ckptSaveStep(ckptSaveStep: number  | undefined) {
        this['ckpt_save_step'] = ckptSaveStep;
    }
    public get ckptSaveStep(): number | undefined {
        return this['ckpt_save_step'];
    }
}