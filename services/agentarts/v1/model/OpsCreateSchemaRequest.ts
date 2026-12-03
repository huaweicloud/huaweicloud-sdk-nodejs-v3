

export class OpsCreateSchemaRequest {
    public id?: string;
    public name?: string;
    public type?: OpsCreateSchemaRequestTypeEnum | string;
    private 'content_type'?: OpsCreateSchemaRequestContentTypeEnum | string;
    private 'is_required'?: boolean;
    public description?: string;
    public constructor(name?: string, type?: string) { 
        this['name'] = name;
        this['type'] = type;
    }
    public withId(id: string): OpsCreateSchemaRequest {
        this['id'] = id;
        return this;
    }
    public withName(name: string): OpsCreateSchemaRequest {
        this['name'] = name;
        return this;
    }
    public withType(type: OpsCreateSchemaRequestTypeEnum | string): OpsCreateSchemaRequest {
        this['type'] = type;
        return this;
    }
    public withContentType(contentType: OpsCreateSchemaRequestContentTypeEnum | string): OpsCreateSchemaRequest {
        this['content_type'] = contentType;
        return this;
    }
    public set contentType(contentType: OpsCreateSchemaRequestContentTypeEnum | string  | undefined) {
        this['content_type'] = contentType;
    }
    public get contentType(): OpsCreateSchemaRequestContentTypeEnum | string | undefined {
        return this['content_type'];
    }
    public withIsRequired(isRequired: boolean): OpsCreateSchemaRequest {
        this['is_required'] = isRequired;
        return this;
    }
    public set isRequired(isRequired: boolean  | undefined) {
        this['is_required'] = isRequired;
    }
    public get isRequired(): boolean | undefined {
        return this['is_required'];
    }
    public withDescription(description: string): OpsCreateSchemaRequest {
        this['description'] = description;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsCreateSchemaRequestTypeEnum {
    STRING = 'String',
    INTEGER = 'Integer',
    FLOAT = 'Float',
    BOOLEAN = 'Boolean'
}
/**
    * @export
    * @enum {string}
    */
export enum OpsCreateSchemaRequestContentTypeEnum {
    TEXT = 'text',
    IMAGE = 'image',
    AUDIO = 'audio',
    VIDEO = 'video',
    FILE = 'file'
}
