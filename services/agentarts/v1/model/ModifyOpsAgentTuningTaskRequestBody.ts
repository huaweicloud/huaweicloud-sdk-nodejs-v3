import { OpsAgentTuningTaskAgent } from './OpsAgentTuningTaskAgent';
import { OpsSampleDuration } from './OpsSampleDuration';
import { OpsSampleStrategy } from './OpsSampleStrategy';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';
import { OpsTuningTarget } from './OpsTuningTarget';


export class ModifyOpsAgentTuningTaskRequestBody {
    public name?: string;
    public description?: string;
    public type?: ModifyOpsAgentTuningTaskRequestBodyTypeEnum | string;
    public agent?: OpsAgentTuningTaskAgent;
    private 'tuning_target'?: OpsTuningTarget;
    private 'sample_duration'?: OpsSampleDuration;
    private 'sample_strategy'?: OpsSampleStrategy;
    private 'agency_name'?: string;
    public tags?: Array<OpsTasksTagForTMS>;
    public constructor(name?: string, type?: string, agent?: OpsAgentTuningTaskAgent, tuningTarget?: OpsTuningTarget, sampleDuration?: OpsSampleDuration, sampleStrategy?: OpsSampleStrategy, agencyName?: string) { 
        this['name'] = name;
        this['type'] = type;
        this['agent'] = agent;
        this['tuning_target'] = tuningTarget;
        this['sample_duration'] = sampleDuration;
        this['sample_strategy'] = sampleStrategy;
        this['agency_name'] = agencyName;
    }
    public withName(name: string): ModifyOpsAgentTuningTaskRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): ModifyOpsAgentTuningTaskRequestBody {
        this['description'] = description;
        return this;
    }
    public withType(type: ModifyOpsAgentTuningTaskRequestBodyTypeEnum | string): ModifyOpsAgentTuningTaskRequestBody {
        this['type'] = type;
        return this;
    }
    public withAgent(agent: OpsAgentTuningTaskAgent): ModifyOpsAgentTuningTaskRequestBody {
        this['agent'] = agent;
        return this;
    }
    public withTuningTarget(tuningTarget: OpsTuningTarget): ModifyOpsAgentTuningTaskRequestBody {
        this['tuning_target'] = tuningTarget;
        return this;
    }
    public set tuningTarget(tuningTarget: OpsTuningTarget  | undefined) {
        this['tuning_target'] = tuningTarget;
    }
    public get tuningTarget(): OpsTuningTarget | undefined {
        return this['tuning_target'];
    }
    public withSampleDuration(sampleDuration: OpsSampleDuration): ModifyOpsAgentTuningTaskRequestBody {
        this['sample_duration'] = sampleDuration;
        return this;
    }
    public set sampleDuration(sampleDuration: OpsSampleDuration  | undefined) {
        this['sample_duration'] = sampleDuration;
    }
    public get sampleDuration(): OpsSampleDuration | undefined {
        return this['sample_duration'];
    }
    public withSampleStrategy(sampleStrategy: OpsSampleStrategy): ModifyOpsAgentTuningTaskRequestBody {
        this['sample_strategy'] = sampleStrategy;
        return this;
    }
    public set sampleStrategy(sampleStrategy: OpsSampleStrategy  | undefined) {
        this['sample_strategy'] = sampleStrategy;
    }
    public get sampleStrategy(): OpsSampleStrategy | undefined {
        return this['sample_strategy'];
    }
    public withAgencyName(agencyName: string): ModifyOpsAgentTuningTaskRequestBody {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withTags(tags: Array<OpsTasksTagForTMS>): ModifyOpsAgentTuningTaskRequestBody {
        this['tags'] = tags;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ModifyOpsAgentTuningTaskRequestBodyTypeEnum {
    TOOL = 'tool',
    SKILL = 'skill'
}
