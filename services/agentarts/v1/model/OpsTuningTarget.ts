import { OpsSkill } from './OpsSkill';
import { OpsTool } from './OpsTool';


export class OpsTuningTarget {
    public tools?: Array<OpsTool>;
    public skills?: Array<OpsSkill>;
    public constructor() { 
    }
    public withTools(tools: Array<OpsTool>): OpsTuningTarget {
        this['tools'] = tools;
        return this;
    }
    public withSkills(skills: Array<OpsSkill>): OpsTuningTarget {
        this['skills'] = skills;
        return this;
    }
}