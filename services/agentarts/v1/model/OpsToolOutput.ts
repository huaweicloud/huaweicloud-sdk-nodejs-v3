

export class OpsToolOutput {
    public name?: string;
    public description?: string;
    public explanation?: string;
    public constructor(name?: string, description?: string) { 
        this['name'] = name;
        this['description'] = description;
    }
    public withName(name: string): OpsToolOutput {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): OpsToolOutput {
        this['description'] = description;
        return this;
    }
    public withExplanation(explanation: string): OpsToolOutput {
        this['explanation'] = explanation;
        return this;
    }
}