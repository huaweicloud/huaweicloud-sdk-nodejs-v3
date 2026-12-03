

export class CoreAgentSkill {
    private 'skill_id'?: string;
    private 'skill_name'?: string;
    public description?: string;
    public version?: number;
    public constructor(skillId?: string, skillName?: string) { 
        this['skill_id'] = skillId;
        this['skill_name'] = skillName;
    }
    public withSkillId(skillId: string): CoreAgentSkill {
        this['skill_id'] = skillId;
        return this;
    }
    public set skillId(skillId: string  | undefined) {
        this['skill_id'] = skillId;
    }
    public get skillId(): string | undefined {
        return this['skill_id'];
    }
    public withSkillName(skillName: string): CoreAgentSkill {
        this['skill_name'] = skillName;
        return this;
    }
    public set skillName(skillName: string  | undefined) {
        this['skill_name'] = skillName;
    }
    public get skillName(): string | undefined {
        return this['skill_name'];
    }
    public withDescription(description: string): CoreAgentSkill {
        this['description'] = description;
        return this;
    }
    public withVersion(version: number): CoreAgentSkill {
        this['version'] = version;
        return this;
    }
}