

export class ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentInputSchemas {
    private 'json_schema'?: string;
    public key?: string;
    private 'support_content_types'?: Array<string>;
    public constructor() { 
    }
    public withJsonSchema(jsonSchema: string): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentInputSchemas {
        this['json_schema'] = jsonSchema;
        return this;
    }
    public set jsonSchema(jsonSchema: string  | undefined) {
        this['json_schema'] = jsonSchema;
    }
    public get jsonSchema(): string | undefined {
        return this['json_schema'];
    }
    public withKey(key: string): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentInputSchemas {
        this['key'] = key;
        return this;
    }
    public withSupportContentTypes(supportContentTypes: Array<string>): ShowOpsEvaluatorTemplateResponseBodyTemplateEvaluatorContentInputSchemas {
        this['support_content_types'] = supportContentTypes;
        return this;
    }
    public set supportContentTypes(supportContentTypes: Array<string>  | undefined) {
        this['support_content_types'] = supportContentTypes;
    }
    public get supportContentTypes(): Array<string> | undefined {
        return this['support_content_types'];
    }
}