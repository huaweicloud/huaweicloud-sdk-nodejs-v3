

export class TokenParams {
    public name?: string;
    public duration?: number;
    public scopes?: Array<string>;
    public description?: string;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withName(name: string): TokenParams {
        this['name'] = name;
        return this;
    }
    public withDuration(duration: number): TokenParams {
        this['duration'] = duration;
        return this;
    }
    public withScopes(scopes: Array<string>): TokenParams {
        this['scopes'] = scopes;
        return this;
    }
    public withDescription(description: string): TokenParams {
        this['description'] = description;
        return this;
    }
}