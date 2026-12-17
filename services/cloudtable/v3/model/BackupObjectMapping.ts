

export class BackupObjectMapping {
    private 'object_type'?: BackupObjectMappingObjectTypeEnum | string;
    private 'object_name'?: string;
    private 'target_name'?: string;
    public constructor(objectType?: string, objectName?: string) { 
        this['object_type'] = objectType;
        this['object_name'] = objectName;
    }
    public withObjectType(objectType: BackupObjectMappingObjectTypeEnum | string): BackupObjectMapping {
        this['object_type'] = objectType;
        return this;
    }
    public set objectType(objectType: BackupObjectMappingObjectTypeEnum | string  | undefined) {
        this['object_type'] = objectType;
    }
    public get objectType(): BackupObjectMappingObjectTypeEnum | string | undefined {
        return this['object_type'];
    }
    public withObjectName(objectName: string): BackupObjectMapping {
        this['object_name'] = objectName;
        return this;
    }
    public set objectName(objectName: string  | undefined) {
        this['object_name'] = objectName;
    }
    public get objectName(): string | undefined {
        return this['object_name'];
    }
    public withTargetName(targetName: string): BackupObjectMapping {
        this['target_name'] = targetName;
        return this;
    }
    public set targetName(targetName: string  | undefined) {
        this['target_name'] = targetName;
    }
    public get targetName(): string | undefined {
        return this['target_name'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum BackupObjectMappingObjectTypeEnum {
    TABLE = 'TABLE'
}
