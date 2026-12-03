

export class OpsCorrection {
    public reason?: string;
    public score?: number;
    private 'updated_user_id'?: string;
    public constructor() { 
    }
    public withReason(reason: string): OpsCorrection {
        this['reason'] = reason;
        return this;
    }
    public withScore(score: number): OpsCorrection {
        this['score'] = score;
        return this;
    }
    public withUpdatedUserId(updatedUserId: string): OpsCorrection {
        this['updated_user_id'] = updatedUserId;
        return this;
    }
    public set updatedUserId(updatedUserId: string  | undefined) {
        this['updated_user_id'] = updatedUserId;
    }
    public get updatedUserId(): string | undefined {
        return this['updated_user_id'];
    }
}