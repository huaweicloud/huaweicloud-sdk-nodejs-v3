

export class FeatureSpec {
    private 'feature_key'?: string;
    public required?: FeatureSpecRequiredEnum | string;
    private 'value_type'?: FeatureSpecValueTypeEnum | string;
    private 'allowed_values'?: Array<string>;
    public constructor(featureKey?: string, required?: string, valueType?: string, allowedValues?: Array<string>) { 
        this['feature_key'] = featureKey;
        this['required'] = required;
        this['value_type'] = valueType;
        this['allowed_values'] = allowedValues;
    }
    public withFeatureKey(featureKey: string): FeatureSpec {
        this['feature_key'] = featureKey;
        return this;
    }
    public set featureKey(featureKey: string  | undefined) {
        this['feature_key'] = featureKey;
    }
    public get featureKey(): string | undefined {
        return this['feature_key'];
    }
    public withRequired(required: FeatureSpecRequiredEnum | string): FeatureSpec {
        this['required'] = required;
        return this;
    }
    public withValueType(valueType: FeatureSpecValueTypeEnum | string): FeatureSpec {
        this['value_type'] = valueType;
        return this;
    }
    public set valueType(valueType: FeatureSpecValueTypeEnum | string  | undefined) {
        this['value_type'] = valueType;
    }
    public get valueType(): FeatureSpecValueTypeEnum | string | undefined {
        return this['value_type'];
    }
    public withAllowedValues(allowedValues: Array<string>): FeatureSpec {
        this['allowed_values'] = allowedValues;
        return this;
    }
    public set allowedValues(allowedValues: Array<string>  | undefined) {
        this['allowed_values'] = allowedValues;
    }
    public get allowedValues(): Array<string> | undefined {
        return this['allowed_values'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum FeatureSpecRequiredEnum {
    REQUIRED = 'required',
    CONDITIONAL = 'conditional',
    OPTIONAL = 'optional'
}
/**
    * @export
    * @enum {string}
    */
export enum FeatureSpecValueTypeEnum {
    ENUM = 'enum',
    BOOLEAN = 'boolean',
    STRING = 'string',
    INTEGER = 'integer'
}
