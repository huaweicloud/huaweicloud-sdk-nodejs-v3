

export class CreateOpsSchemaRequest {
    public id?: string;
    private 'content_type'?: CreateOpsSchemaRequestContentTypeEnum | string;
    public name?: string;
    public type?: CreateOpsSchemaRequestTypeEnum | string;
    private 'is_required'?: boolean;
    public description?: string;
    public constructor(name?: string, type?: string) { 
        this['name'] = name;
        this['type'] = type;
    }
    public withId(id: string): CreateOpsSchemaRequest {
        this['id'] = id;
        return this;
    }
    public withContentType(contentType: CreateOpsSchemaRequestContentTypeEnum | string): CreateOpsSchemaRequest {
        this['content_type'] = contentType;
        return this;
    }
    public set contentType(contentType: CreateOpsSchemaRequestContentTypeEnum | string  | undefined) {
        this['content_type'] = contentType;
    }
    public get contentType(): CreateOpsSchemaRequestContentTypeEnum | string | undefined {
        return this['content_type'];
    }
    public withName(name: string): CreateOpsSchemaRequest {
        this['name'] = name;
        return this;
    }
    public withType(type: CreateOpsSchemaRequestTypeEnum | string): CreateOpsSchemaRequest {
        this['type'] = type;
        return this;
    }
    public withIsRequired(isRequired: boolean): CreateOpsSchemaRequest {
        this['is_required'] = isRequired;
        return this;
    }
    public set isRequired(isRequired: boolean  | undefined) {
        this['is_required'] = isRequired;
    }
    public get isRequired(): boolean | undefined {
        return this['is_required'];
    }
    public withDescription(description: string): CreateOpsSchemaRequest {
        this['description'] = description;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateOpsSchemaRequestContentTypeEnum {
    TEXT = 'text',
    IMAGE = 'image',
    AUDIO = 'audio',
    VIDEO = 'video',
    FILE = 'file'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateOpsSchemaRequestTypeEnum {
    STRING = 'String',
    INTEGER = 'Integer',
    FLOAT = 'Float',
    BOOLEAN = 'Boolean'
}
