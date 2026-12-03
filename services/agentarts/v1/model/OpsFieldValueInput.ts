

export class OpsFieldValueInput {
    public id?: string;
    public required?: boolean;
    public key?: string;
    public type?: string;
    private 'content_type'?: string;
    public value?: string;
    public constructor(key?: string, type?: string, value?: string) { 
        this['key'] = key;
        this['type'] = type;
        this['value'] = value;
    }
    public withId(id: string): OpsFieldValueInput {
        this['id'] = id;
        return this;
    }
    public withRequired(required: boolean): OpsFieldValueInput {
        this['required'] = required;
        return this;
    }
    public withKey(key: string): OpsFieldValueInput {
        this['key'] = key;
        return this;
    }
    public withType(type: string): OpsFieldValueInput {
        this['type'] = type;
        return this;
    }
    public withContentType(contentType: string): OpsFieldValueInput {
        this['content_type'] = contentType;
        return this;
    }
    public set contentType(contentType: string  | undefined) {
        this['content_type'] = contentType;
    }
    public get contentType(): string | undefined {
        return this['content_type'];
    }
    public withValue(value: string): OpsFieldValueInput {
        this['value'] = value;
        return this;
    }
}