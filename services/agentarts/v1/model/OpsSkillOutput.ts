

export class OpsSkillOutput {
    public name?: string;
    public description?: string;
    public content?: string;
    public explanation?: string;
    public constructor(name?: string, description?: string, content?: string) { 
        this['name'] = name;
        this['description'] = description;
        this['content'] = content;
    }
    public withName(name: string): OpsSkillOutput {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): OpsSkillOutput {
        this['description'] = description;
        return this;
    }
    public withContent(content: string): OpsSkillOutput {
        this['content'] = content;
        return this;
    }
    public withExplanation(explanation: string): OpsSkillOutput {
        this['explanation'] = explanation;
        return this;
    }
}