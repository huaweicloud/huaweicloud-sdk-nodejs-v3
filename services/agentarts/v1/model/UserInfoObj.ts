

export class UserInfoObj {
    public name?: string;
    private 'user_id'?: string;
    public constructor() { 
    }
    public withName(name: string): UserInfoObj {
        this['name'] = name;
        return this;
    }
    public withUserId(userId: string): UserInfoObj {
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