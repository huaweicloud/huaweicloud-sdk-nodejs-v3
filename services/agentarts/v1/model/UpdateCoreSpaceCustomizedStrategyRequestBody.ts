import { UpdateCoreSpaceMemoryStrategyRequestBody } from './UpdateCoreSpaceMemoryStrategyRequestBody';


export class UpdateCoreSpaceCustomizedStrategyRequestBody {
    public body?: UpdateCoreSpaceMemoryStrategyRequestBody;
    public constructor() { 
    }
    public withBody(body: UpdateCoreSpaceMemoryStrategyRequestBody): UpdateCoreSpaceCustomizedStrategyRequestBody {
        this['body'] = body;
        return this;
    }
}