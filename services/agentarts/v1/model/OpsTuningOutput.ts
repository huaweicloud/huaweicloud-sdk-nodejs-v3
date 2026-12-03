import { OpsSkillOutput } from './OpsSkillOutput';
import { OpsToolOutput } from './OpsToolOutput';


export class OpsTuningOutput {
    public tools?: Array<OpsToolOutput>;
    public skills?: Array<OpsSkillOutput>;
    public constructor() { 
    }
    public withTools(tools: Array<OpsToolOutput>): OpsTuningOutput {
        this['tools'] = tools;
        return this;
    }
    public withSkills(skills: Array<OpsSkillOutput>): OpsTuningOutput {
        this['skills'] = skills;
        return this;
    }
}