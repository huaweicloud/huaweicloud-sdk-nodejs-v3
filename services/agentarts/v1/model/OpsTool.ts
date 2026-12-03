

export class OpsTool {
    public name?: string;
    public description?: string;
    public constructor(name?: string, description?: string) { 
        this['name'] = name;
        this['description'] = description;
    }
    public withName(name: string): OpsTool {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): OpsTool {
        this['description'] = description;
        return this;
    }
}