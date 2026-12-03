

export class ImportOpsResultsRequestBodySchemaMapping {
    public source?: string;
    public target?: string;
    public type?: string;
    public constructor(source?: string, target?: string, type?: string) { 
        this['source'] = source;
        this['target'] = target;
        this['type'] = type;
    }
    public withSource(source: string): ImportOpsResultsRequestBodySchemaMapping {
        this['source'] = source;
        return this;
    }
    public withTarget(target: string): ImportOpsResultsRequestBodySchemaMapping {
        this['target'] = target;
        return this;
    }
    public withType(type: string): ImportOpsResultsRequestBodySchemaMapping {
        this['type'] = type;
        return this;
    }
}