

export class DeleteCoreSpaceCustomizedStrategyRequest {
    private 'space_id'?: string;
    private 'strategy_id'?: string;
    public constructor(spaceId?: string, strategyId?: string) { 
        this['space_id'] = spaceId;
        this['strategy_id'] = strategyId;
    }
    public withSpaceId(spaceId: string): DeleteCoreSpaceCustomizedStrategyRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withStrategyId(strategyId: string): DeleteCoreSpaceCustomizedStrategyRequest {
        this['strategy_id'] = strategyId;
        return this;
    }
    public set strategyId(strategyId: string  | undefined) {
        this['strategy_id'] = strategyId;
    }
    public get strategyId(): string | undefined {
        return this['strategy_id'];
    }
}