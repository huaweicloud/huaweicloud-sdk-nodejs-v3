import { ModifyOpsAnalysisTask } from './ModifyOpsAnalysisTask';
import { OpsAnalysisTaskAgent } from './OpsAnalysisTaskAgent';
import { OpsExecutionStrategy } from './OpsExecutionStrategy';
import { OpsSampleStrategy } from './OpsSampleStrategy';
import { OpsTasksTagForTMS } from './OpsTasksTagForTMS';


export class UpdateOpsAnalysisTaskRequestBody {
    public name?: string;
    public description?: string;
    public agent?: OpsAnalysisTaskAgent;
    private 'execution_strategy'?: OpsExecutionStrategy;
    private 'sample_strategy'?: OpsSampleStrategy;
    private 'agency_name'?: string;
    public tags?: Array<OpsTasksTagForTMS>;
    public constructor(name?: string, agent?: OpsAnalysisTaskAgent, executionStrategy?: OpsExecutionStrategy, sampleStrategy?: OpsSampleStrategy, agencyName?: string) { 
        this['name'] = name;
        this['agent'] = agent;
        this['execution_strategy'] = executionStrategy;
        this['sample_strategy'] = sampleStrategy;
        this['agency_name'] = agencyName;
    }
    public withName(name: string): UpdateOpsAnalysisTaskRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateOpsAnalysisTaskRequestBody {
        this['description'] = description;
        return this;
    }
    public withAgent(agent: OpsAnalysisTaskAgent): UpdateOpsAnalysisTaskRequestBody {
        this['agent'] = agent;
        return this;
    }
    public withExecutionStrategy(executionStrategy: OpsExecutionStrategy): UpdateOpsAnalysisTaskRequestBody {
        this['execution_strategy'] = executionStrategy;
        return this;
    }
    public set executionStrategy(executionStrategy: OpsExecutionStrategy  | undefined) {
        this['execution_strategy'] = executionStrategy;
    }
    public get executionStrategy(): OpsExecutionStrategy | undefined {
        return this['execution_strategy'];
    }
    public withSampleStrategy(sampleStrategy: OpsSampleStrategy): UpdateOpsAnalysisTaskRequestBody {
        this['sample_strategy'] = sampleStrategy;
        return this;
    }
    public set sampleStrategy(sampleStrategy: OpsSampleStrategy  | undefined) {
        this['sample_strategy'] = sampleStrategy;
    }
    public get sampleStrategy(): OpsSampleStrategy | undefined {
        return this['sample_strategy'];
    }
    public withAgencyName(agencyName: string): UpdateOpsAnalysisTaskRequestBody {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withTags(tags: Array<OpsTasksTagForTMS>): UpdateOpsAnalysisTaskRequestBody {
        this['tags'] = tags;
        return this;
    }
}