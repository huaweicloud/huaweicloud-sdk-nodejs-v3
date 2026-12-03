import { CoreSpaceMemoryStrategyStepRequestBody } from './CoreSpaceMemoryStrategyStepRequestBody';


export class CreateCoreSpaceMemoryStrategyRequestBody {
    public name?: string;
    public type?: CreateCoreSpaceMemoryStrategyRequestBodyTypeEnum | string;
    public steps?: Array<CoreSpaceMemoryStrategyStepRequestBody>;
    public constructor(name?: string, type?: string, steps?: Array<CoreSpaceMemoryStrategyStepRequestBody>) { 
        this['name'] = name;
        this['type'] = type;
        this['steps'] = steps;
    }
    public withName(name: string): CreateCoreSpaceMemoryStrategyRequestBody {
        this['name'] = name;
        return this;
    }
    public withType(type: CreateCoreSpaceMemoryStrategyRequestBodyTypeEnum | string): CreateCoreSpaceMemoryStrategyRequestBody {
        this['type'] = type;
        return this;
    }
    public withSteps(steps: Array<CoreSpaceMemoryStrategyStepRequestBody>): CreateCoreSpaceMemoryStrategyRequestBody {
        this['steps'] = steps;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateCoreSpaceMemoryStrategyRequestBodyTypeEnum {
    SEMANTIC = 'semantic',
    SUMMARY = 'summary',
    USER_PREFERENCE = 'user_preference',
    EPISODIC = 'episodic'
}
