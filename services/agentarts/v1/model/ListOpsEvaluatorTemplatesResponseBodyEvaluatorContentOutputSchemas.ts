

export class ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentOutputSchemas {
    private 'json_schema'?: string;
    public key?: string;
    public constructor() { 
    }
    public withJsonSchema(jsonSchema: string): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentOutputSchemas {
        this['json_schema'] = jsonSchema;
        return this;
    }
    public set jsonSchema(jsonSchema: string  | undefined) {
        this['json_schema'] = jsonSchema;
    }
    public get jsonSchema(): string | undefined {
        return this['json_schema'];
    }
    public withKey(key: string): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentOutputSchemas {
        this['key'] = key;
        return this;
    }
}