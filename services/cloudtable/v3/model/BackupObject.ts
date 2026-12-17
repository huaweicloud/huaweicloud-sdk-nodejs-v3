

export class BackupObject {
    private 'object_type'?: BackupObjectObjectTypeEnum | string;
    private 'object_name'?: string;
    public constructor(objectType?: string, objectName?: string) { 
        this['object_type'] = objectType;
        this['object_name'] = objectName;
    }
    public withObjectType(objectType: BackupObjectObjectTypeEnum | string): BackupObject {
        this['object_type'] = objectType;
        return this;
    }
    public set objectType(objectType: BackupObjectObjectTypeEnum | string  | undefined) {
        this['object_type'] = objectType;
    }
    public get objectType(): BackupObjectObjectTypeEnum | string | undefined {
        return this['object_type'];
    }
    public withObjectName(objectName: string): BackupObject {
        this['object_name'] = objectName;
        return this;
    }
    public set objectName(objectName: string  | undefined) {
        this['object_name'] = objectName;
    }
    public get objectName(): string | undefined {
        return this['object_name'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum BackupObjectObjectTypeEnum {
    TABLE = 'TABLE'
}
