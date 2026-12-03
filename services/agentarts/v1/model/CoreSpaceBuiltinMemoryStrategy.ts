import { CoreSpaceBuiltinMemoryStrategyStep } from './CoreSpaceBuiltinMemoryStrategyStep';


export class CoreSpaceBuiltinMemoryStrategy {
    public id?: string;
    public name?: string;
    public type?: CoreSpaceBuiltinMemoryStrategyTypeEnum | string;
    public steps?: Array<CoreSpaceBuiltinMemoryStrategyStep>;
    public constructor(id?: string, name?: string, type?: string) { 
        this['id'] = id;
        this['name'] = name;
        this['type'] = type;
    }
    public withId(id: string): CoreSpaceBuiltinMemoryStrategy {
        this['id'] = id;
        return this;
    }
    public withName(name: string): CoreSpaceBuiltinMemoryStrategy {
        this['name'] = name;
        return this;
    }
    public withType(type: CoreSpaceBuiltinMemoryStrategyTypeEnum | string): CoreSpaceBuiltinMemoryStrategy {
        this['type'] = type;
        return this;
    }
    public withSteps(steps: Array<CoreSpaceBuiltinMemoryStrategyStep>): CoreSpaceBuiltinMemoryStrategy {
        this['steps'] = steps;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreSpaceBuiltinMemoryStrategyTypeEnum {
    SEMANTIC = 'semantic',
    SUMMARY = 'summary',
    USER_PREFERENCE = 'user_preference',
    EPISODIC = 'episodic',
    PROCEDURAL = 'procedural'
}
