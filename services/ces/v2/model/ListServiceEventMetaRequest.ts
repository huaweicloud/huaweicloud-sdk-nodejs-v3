

export class ListServiceEventMetaRequest {
    public language?: string;
    public namespace?: string;
    public offset?: number;
    public limit?: number;
    public constructor(language?: string) { 
        this['language'] = language;
    }
    public withLanguage(language: string): ListServiceEventMetaRequest {
        this['language'] = language;
        return this;
    }
    public withNamespace(namespace: string): ListServiceEventMetaRequest {
        this['namespace'] = namespace;
        return this;
    }
    public withOffset(offset: number): ListServiceEventMetaRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListServiceEventMetaRequest {
        this['limit'] = limit;
        return this;
    }
}