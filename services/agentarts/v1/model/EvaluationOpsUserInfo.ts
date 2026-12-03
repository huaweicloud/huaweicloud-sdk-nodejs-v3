

export class EvaluationOpsUserInfo {
    public name?: string;
    private 'user_id'?: string;
    public constructor() { 
    }
    public withName(name: string): EvaluationOpsUserInfo {
        this['name'] = name;
        return this;
    }
    public withUserId(userId: string): EvaluationOpsUserInfo {
        this['user_id'] = userId;
        return this;
    }
    public set userId(userId: string  | undefined) {
        this['user_id'] = userId;
    }
    public get userId(): string | undefined {
        return this['user_id'];
    }
}