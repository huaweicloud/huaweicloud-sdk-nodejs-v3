

export class ListWorkspacesRequest {
    public language?: string;
    public constructor() { 
    }
    public withLanguage(language: string): ListWorkspacesRequest {
        this['language'] = language;
        return this;
    }
}