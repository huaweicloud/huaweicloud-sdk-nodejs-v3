import { CoreSpaceMemoryStrategyStep } from './CoreSpaceMemoryStrategyStep';


export class CoreSpaceMemoryStrategy {
    public id?: string;
    public name?: string;
    public type?: CoreSpaceMemoryStrategyTypeEnum | string;
    private 'origin_type'?: CoreSpaceMemoryStrategyOriginTypeEnum | string;
    public steps?: Array<CoreSpaceMemoryStrategyStep>;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor(id?: string, name?: string, type?: string, originType?: string, createdAt?: Date, updatedAt?: Date) { 
        this['id'] = id;
        this['name'] = name;
        this['type'] = type;
        this['origin_type'] = originType;
        this['created_at'] = createdAt;
        this['updated_at'] = updatedAt;
    }
    public withId(id: string): CoreSpaceMemoryStrategy {
        this['id'] = id;
        return this;
    }
    public withName(name: string): CoreSpaceMemoryStrategy {
        this['name'] = name;
        return this;
    }
    public withType(type: CoreSpaceMemoryStrategyTypeEnum | string): CoreSpaceMemoryStrategy {
        this['type'] = type;
        return this;
    }
    public withOriginType(originType: CoreSpaceMemoryStrategyOriginTypeEnum | string): CoreSpaceMemoryStrategy {
        this['origin_type'] = originType;
        return this;
    }
    public set originType(originType: CoreSpaceMemoryStrategyOriginTypeEnum | string  | undefined) {
        this['origin_type'] = originType;
    }
    public get originType(): CoreSpaceMemoryStrategyOriginTypeEnum | string | undefined {
        return this['origin_type'];
    }
    public withSteps(steps: Array<CoreSpaceMemoryStrategyStep>): CoreSpaceMemoryStrategy {
        this['steps'] = steps;
        return this;
    }
    public withCreatedAt(createdAt: Date): CoreSpaceMemoryStrategy {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreSpaceMemoryStrategy {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreSpaceMemoryStrategyTypeEnum {
    SEMANTIC = 'semantic',
    SUMMARY = 'summary',
    USER_PREFERENCE = 'user_preference',
    EPISODIC = 'episodic',
    PROCEDURAL = 'procedural'
}
/**
    * @export
    * @enum {string}
    */
export enum CoreSpaceMemoryStrategyOriginTypeEnum {
    BUILTIN = 'builtin',
    USER = 'user'
}
