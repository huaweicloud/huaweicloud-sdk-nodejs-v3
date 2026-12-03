import { CoreSpaceMemoryStrategyStepRequestBody } from './CoreSpaceMemoryStrategyStepRequestBody';


export class UpdateCoreSpaceMemoryStrategyRequestBody {
    public name?: string;
    public steps?: Array<CoreSpaceMemoryStrategyStepRequestBody>;
    public constructor(steps?: Array<CoreSpaceMemoryStrategyStepRequestBody>) { 
        this['steps'] = steps;
    }
    public withName(name: string): UpdateCoreSpaceMemoryStrategyRequestBody {
        this['name'] = name;
        return this;
    }
    public withSteps(steps: Array<CoreSpaceMemoryStrategyStepRequestBody>): UpdateCoreSpaceMemoryStrategyRequestBody {
        this['steps'] = steps;
        return this;
    }
}