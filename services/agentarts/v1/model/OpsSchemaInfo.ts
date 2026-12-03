

export class OpsSchemaInfo {
    public id?: string;
    public name?: string;
    public type?: OpsSchemaInfoTypeEnum | string;
    public description?: string;
    private 'is_required'?: boolean;
    public constructor() { 
    }
    public withId(id: string): OpsSchemaInfo {
        this['id'] = id;
        return this;
    }
    public withName(name: string): OpsSchemaInfo {
        this['name'] = name;
        return this;
    }
    public withType(type: OpsSchemaInfoTypeEnum | string): OpsSchemaInfo {
        this['type'] = type;
        return this;
    }
    public withDescription(description: string): OpsSchemaInfo {
        this['description'] = description;
        return this;
    }
    public withIsRequired(isRequired: boolean): OpsSchemaInfo {
        this['is_required'] = isRequired;
        return this;
    }
    public set isRequired(isRequired: boolean  | undefined) {
        this['is_required'] = isRequired;
    }
    public get isRequired(): boolean | undefined {
        return this['is_required'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsSchemaInfoTypeEnum {
    STRING = 'String',
    INTEGER = 'Integer',
    FLOAT = 'Float',
    BOOLEAN = 'Boolean',
    OBJECT = 'Object',
    ARRAYSTRING = 'Array<String>',
    ARRAYINTEGER = 'Array<Integer>',
    ARRAYFLOAT = 'Array<Float>',
    ARRAYBOOLEAN = 'Array<Boolean>',
    ARRAYOBJECT = 'Array<Object>',
    TRAJECTORY = 'Trajectory'
}
