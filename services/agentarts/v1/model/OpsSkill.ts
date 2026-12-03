

export class OpsSkill {
    public name?: string;
    public description?: string;
    public content?: string;
    public constructor(name?: string, description?: string, content?: string) { 
        this['name'] = name;
        this['description'] = description;
        this['content'] = content;
    }
    public withName(name: string): OpsSkill {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): OpsSkill {
        this['description'] = description;
        return this;
    }
    public withContent(content: string): OpsSkill {
        this['content'] = content;
        return this;
    }
}