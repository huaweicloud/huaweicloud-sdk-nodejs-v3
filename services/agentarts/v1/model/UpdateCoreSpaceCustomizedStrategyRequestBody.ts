import { CoreSpaceMemoryStrategyStepRequestBody } from './CoreSpaceMemoryStrategyStepRequestBody';
import { UpdateCoreSpaceMemoryStrategyRequestBody } from './UpdateCoreSpaceMemoryStrategyRequestBody';


export class UpdateCoreSpaceCustomizedStrategyRequestBody {
    public name?: string;
    public steps?: Array<CoreSpaceMemoryStrategyStepRequestBody>;
    public constructor(steps?: Array<CoreSpaceMemoryStrategyStepRequestBody>) { 
        this['steps'] = steps;
    }
    public withName(name: string): UpdateCoreSpaceCustomizedStrategyRequestBody {
        this['name'] = name;
        return this;
    }
    public withSteps(steps: Array<CoreSpaceMemoryStrategyStepRequestBody>): UpdateCoreSpaceCustomizedStrategyRequestBody {
        this['steps'] = steps;
        return this;
    }
}