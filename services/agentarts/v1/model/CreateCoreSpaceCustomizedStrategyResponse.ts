import { CoreSpaceMemoryStrategy } from './CoreSpaceMemoryStrategy';
import { CoreSpaceMemoryStrategyStep } from './CoreSpaceMemoryStrategyStep';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateCoreSpaceCustomizedStrategyResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    public type?: CreateCoreSpaceCustomizedStrategyResponseTypeEnum | string;
    private 'origin_type'?: CreateCoreSpaceCustomizedStrategyResponseOriginTypeEnum | string;
    public steps?: Array<CoreSpaceMemoryStrategyStep>;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor(id?: string, name?: string, type?: string, originType?: string, createdAt?: Date, updatedAt?: Date) { 
        super();
        this['id'] = id;
        this['name'] = name;
        this['type'] = type;
        this['origin_type'] = originType;
        this['created_at'] = createdAt;
        this['updated_at'] = updatedAt;
    }
    public withId(id: string): CreateCoreSpaceCustomizedStrategyResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): CreateCoreSpaceCustomizedStrategyResponse {
        this['name'] = name;
        return this;
    }
    public withType(type: CreateCoreSpaceCustomizedStrategyResponseTypeEnum | string): CreateCoreSpaceCustomizedStrategyResponse {
        this['type'] = type;
        return this;
    }
    public withOriginType(originType: CreateCoreSpaceCustomizedStrategyResponseOriginTypeEnum | string): CreateCoreSpaceCustomizedStrategyResponse {
        this['origin_type'] = originType;
        return this;
    }
    public set originType(originType: CreateCoreSpaceCustomizedStrategyResponseOriginTypeEnum | string  | undefined) {
        this['origin_type'] = originType;
    }
    public get originType(): CreateCoreSpaceCustomizedStrategyResponseOriginTypeEnum | string | undefined {
        return this['origin_type'];
    }
    public withSteps(steps: Array<CoreSpaceMemoryStrategyStep>): CreateCoreSpaceCustomizedStrategyResponse {
        this['steps'] = steps;
        return this;
    }
    public withCreatedAt(createdAt: Date): CreateCoreSpaceCustomizedStrategyResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CreateCoreSpaceCustomizedStrategyResponse {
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
export enum CreateCoreSpaceCustomizedStrategyResponseTypeEnum {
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
export enum CreateCoreSpaceCustomizedStrategyResponseOriginTypeEnum {
    BUILTIN = 'builtin',
    USER = 'user'
}
