import { RetryScopeRequest } from './RetryScopeRequest';


export class RetryEnablePoolScopeRequest {
    private 'pool_name'?: string;
    public body?: RetryScopeRequest;
    public constructor(poolName?: string) { 
        this['pool_name'] = poolName;
    }
    public withPoolName(poolName: string): RetryEnablePoolScopeRequest {
        this['pool_name'] = poolName;
        return this;
    }
    public set poolName(poolName: string  | undefined) {
        this['pool_name'] = poolName;
    }
    public get poolName(): string | undefined {
        return this['pool_name'];
    }
    public withBody(body: RetryScopeRequest): RetryEnablePoolScopeRequest {
        this['body'] = body;
        return this;
    }
}