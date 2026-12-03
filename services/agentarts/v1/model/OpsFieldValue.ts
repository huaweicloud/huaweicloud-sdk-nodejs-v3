

export class OpsFieldValue {
    public id?: string;
    public key?: string;
    public type?: string;
    private 'content_type'?: string;
    public value?: object;
    public required?: boolean;
    public constructor() { 
    }
    public withId(id: string): OpsFieldValue {
        this['id'] = id;
        return this;
    }
    public withKey(key: string): OpsFieldValue {
        this['key'] = key;
        return this;
    }
    public withType(type: string): OpsFieldValue {
        this['type'] = type;
        return this;
    }
    public withContentType(contentType: string): OpsFieldValue {
        this['content_type'] = contentType;
        return this;
    }
    public set contentType(contentType: string  | undefined) {
        this['content_type'] = contentType;
    }
    public get contentType(): string | undefined {
        return this['content_type'];
    }
    public withValue(value: object): OpsFieldValue {
        this['value'] = value;
        return this;
    }
    public withRequired(required: boolean): OpsFieldValue {
        this['required'] = required;
        return this;
    }
}