import { CreateCoreSpaceMemoryStrategyRequestBody } from './CreateCoreSpaceMemoryStrategyRequestBody';


export class CreateCoreSpaceCustomizedStrategyRequest {
    private 'space_id'?: string;
    public body?: CreateCoreSpaceMemoryStrategyRequestBody;
    public constructor(spaceId?: string) { 
        this['space_id'] = spaceId;
    }
    public withSpaceId(spaceId: string): CreateCoreSpaceCustomizedStrategyRequest {
        this['space_id'] = spaceId;
        return this;
    }
    public set spaceId(spaceId: string  | undefined) {
        this['space_id'] = spaceId;
    }
    public get spaceId(): string | undefined {
        return this['space_id'];
    }
    public withBody(body: CreateCoreSpaceMemoryStrategyRequestBody): CreateCoreSpaceCustomizedStrategyRequest {
        this['body'] = body;
        return this;
    }
}