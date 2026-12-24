

export class CreateCoreAgentProjectTaskRequestBody {
    public name?: string;
    public description?: string;
    public metadata?: { [key: string]: string; };
    public constructor(name?: string, description?: string) { 
        this['name'] = name;
        this['description'] = description;
    }
    public withName(name: string): CreateCoreAgentProjectTaskRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateCoreAgentProjectTaskRequestBody {
        this['description'] = description;
        return this;
    }
    public withMetadata(metadata: { [key: string]: string; }): CreateCoreAgentProjectTaskRequestBody {
        this['metadata'] = metadata;
        return this;
    }
}