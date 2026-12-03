import { UpdateCoreSpaceCustomizedStrategyRequestBody } from './UpdateCoreSpaceCustomizedStrategyRequestBody';


export class UpdateCoreSpaceCustomizedStrategyRequest {
    private 'space_id'?: string;
    private 'strategy_id'?: string;
    public body?: UpdateCoreSpaceCustomizedStrategyRequestBody;
    public constructor(spaceId?: string, strategyId?: string) { 
        this['space_id'] = spaceId;
        this['strategy_id'] = strategyId;
    }
    public withSpaceId(spaceId: string): UpdateCoreSpaceCustomizedStrategyRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withStrategyId(strategyId: string): UpdateCoreSpaceCustomizedStrategyRequest {
        this['strategy_id'] = strategyId;
        return this;
    }
    public set strategyId(strategyId: string  | undefined) {
        this['strategy_id'] = strategyId;
    }
    public get strategyId(): string | undefined {
        return this['strategy_id'];
    }
    public withBody(body: UpdateCoreSpaceCustomizedStrategyRequestBody): UpdateCoreSpaceCustomizedStrategyRequest {
        this['body'] = body;
        return this;
    }
}