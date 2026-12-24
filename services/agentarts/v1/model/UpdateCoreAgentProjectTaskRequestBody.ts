

export class UpdateCoreAgentProjectTaskRequestBody {
    public name?: string;
    public description?: string;
    public constructor() { 
    }
    public withName(name: string): UpdateCoreAgentProjectTaskRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateCoreAgentProjectTaskRequestBody {
        this['description'] = description;
        return this;
    }
}