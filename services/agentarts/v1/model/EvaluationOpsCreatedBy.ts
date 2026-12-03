

export class EvaluationOpsCreatedBy {
    private 'user_id'?: string;
    public name?: string;
    private 'avatar_url'?: string;
    public constructor() { 
    }
    public withUserId(userId: string): EvaluationOpsCreatedBy {
        this['user_id'] = userId;
        return this;
    }
    public set userId(userId: string  | undefined) {
        this['user_id'] = userId;
    }
    public get userId(): string | undefined {
        return this['user_id'];
    }
    public withName(name: string): EvaluationOpsCreatedBy {
        this['name'] = name;
        return this;
    }
    public withAvatarUrl(avatarUrl: string): EvaluationOpsCreatedBy {
        this['avatar_url'] = avatarUrl;
        return this;
    }
    public set avatarUrl(avatarUrl: string  | undefined) {
        this['avatar_url'] = avatarUrl;
    }
    public get avatarUrl(): string | undefined {
        return this['avatar_url'];
    }
}