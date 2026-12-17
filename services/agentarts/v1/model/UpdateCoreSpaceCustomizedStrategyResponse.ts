import { CoreSpaceMemoryStrategy } from './CoreSpaceMemoryStrategy';
import { CoreSpaceMemoryStrategyStep } from './CoreSpaceMemoryStrategyStep';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateCoreSpaceCustomizedStrategyResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    public type?: UpdateCoreSpaceCustomizedStrategyResponseTypeEnum | string;
    private 'origin_type'?: UpdateCoreSpaceCustomizedStrategyResponseOriginTypeEnum | string;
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
    public withId(id: string): UpdateCoreSpaceCustomizedStrategyResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): UpdateCoreSpaceCustomizedStrategyResponse {
        this['name'] = name;
        return this;
    }
    public withType(type: UpdateCoreSpaceCustomizedStrategyResponseTypeEnum | string): UpdateCoreSpaceCustomizedStrategyResponse {
        this['type'] = type;
        return this;
    }
    public withOriginType(originType: UpdateCoreSpaceCustomizedStrategyResponseOriginTypeEnum | string): UpdateCoreSpaceCustomizedStrategyResponse {
        this['origin_type'] = originType;
        return this;
    }
    public set originType(originType: UpdateCoreSpaceCustomizedStrategyResponseOriginTypeEnum | string  | undefined) {
        this['origin_type'] = originType;
    }
    public get originType(): UpdateCoreSpaceCustomizedStrategyResponseOriginTypeEnum | string | undefined {
        return this['origin_type'];
    }
    public withSteps(steps: Array<CoreSpaceMemoryStrategyStep>): UpdateCoreSpaceCustomizedStrategyResponse {
        this['steps'] = steps;
        return this;
    }
    public withCreatedAt(createdAt: Date): UpdateCoreSpaceCustomizedStrategyResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): UpdateCoreSpaceCustomizedStrategyResponse {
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
export enum UpdateCoreSpaceCustomizedStrategyResponseTypeEnum {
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
export enum UpdateCoreSpaceCustomizedStrategyResponseOriginTypeEnum {
    BUILTIN = 'builtin',
    USER = 'user'
}
