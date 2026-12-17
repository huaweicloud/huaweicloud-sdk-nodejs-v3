

export class RetryScopeRequest {
    public scope?: string;
    public constructor(scope?: string) { 
        this['scope'] = scope;
    }
    public withScope(scope: string): RetryScopeRequest {
        this['scope'] = scope;
        return this;
    }
}