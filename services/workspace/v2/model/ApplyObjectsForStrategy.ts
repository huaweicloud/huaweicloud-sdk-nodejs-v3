

export class ApplyObjectsForStrategy {
    private 'object_type'?: ApplyObjectsForStrategyObjectTypeEnum | string;
    private 'object_id'?: string;
    private 'object_name'?: string;
    private 'effect_type'?: ApplyObjectsForStrategyEffectTypeEnum | string;
    private 'config_id'?: string;
    public constructor(objectType?: string, objectId?: string, objectName?: string) { 
        this['object_type'] = objectType;
        this['object_id'] = objectId;
        this['object_name'] = objectName;
    }
    public withObjectType(objectType: ApplyObjectsForStrategyObjectTypeEnum | string): ApplyObjectsForStrategy {
        this['object_type'] = objectType;
        return this;
    }
    public set objectType(objectType: ApplyObjectsForStrategyObjectTypeEnum | string  | undefined) {
        this['object_type'] = objectType;
    }
    public get objectType(): ApplyObjectsForStrategyObjectTypeEnum | string | undefined {
        return this['object_type'];
    }
    public withObjectId(objectId: string): ApplyObjectsForStrategy {
        this['object_id'] = objectId;
        return this;
    }
    public set objectId(objectId: string  | undefined) {
        this['object_id'] = objectId;
    }
    public get objectId(): string | undefined {
        return this['object_id'];
    }
    public withObjectName(objectName: string): ApplyObjectsForStrategy {
        this['object_name'] = objectName;
        return this;
    }
    public set objectName(objectName: string  | undefined) {
        this['object_name'] = objectName;
    }
    public get objectName(): string | undefined {
        return this['object_name'];
    }
    public withEffectType(effectType: ApplyObjectsForStrategyEffectTypeEnum | string): ApplyObjectsForStrategy {
        this['effect_type'] = effectType;
        return this;
    }
    public set effectType(effectType: ApplyObjectsForStrategyEffectTypeEnum | string  | undefined) {
        this['effect_type'] = effectType;
    }
    public get effectType(): ApplyObjectsForStrategyEffectTypeEnum | string | undefined {
        return this['effect_type'];
    }
    public withConfigId(configId: string): ApplyObjectsForStrategy {
        this['config_id'] = configId;
        return this;
    }
    public set configId(configId: string  | undefined) {
        this['config_id'] = configId;
    }
    public get configId(): string | undefined {
        return this['config_id'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ApplyObjectsForStrategyObjectTypeEnum {
    USER = 'USER',
    USER_GROUP = 'USER_GROUP',
    ALL = 'ALL'
}
/**
    * @export
    * @enum {string}
    */
export enum ApplyObjectsForStrategyEffectTypeEnum {
    INCLUDE = 'INCLUDE',
    EXCLUDE = 'EXCLUDE'
}
