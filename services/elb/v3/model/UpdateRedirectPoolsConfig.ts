

export class UpdateRedirectPoolsConfig {
    private 'pool_id'?: string;
    public weight?: number;
    public constructor(poolId?: string) { 
        this['pool_id'] = poolId;
    }
    public withPoolId(poolId: string): UpdateRedirectPoolsConfig {
        this['pool_id'] = poolId;
        return this;
    }
    public set poolId(poolId: string  | undefined) {
        this['pool_id'] = poolId;
    }
    public get poolId(): string | undefined {
        return this['pool_id'];
    }
    public withWeight(weight: number): UpdateRedirectPoolsConfig {
        this['weight'] = weight;
        return this;
    }
}