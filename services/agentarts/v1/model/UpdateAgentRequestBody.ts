import { AgentModelConfig } from './AgentModelConfig';
import { AgentSkill } from './AgentSkill';
import { CoreAgentObservabilityConfiguration } from './CoreAgentObservabilityConfiguration';
import { CoreAgentTagItem } from './CoreAgentTagItem';
import { UpdateAgentRequestBodyLifecycleConfig } from './UpdateAgentRequestBodyLifecycleConfig';


export class UpdateAgentRequestBody {
    private 'environment_id'?: string;
    public description?: string;
    public model?: Array<AgentModelConfig>;
    private 'system_prompt'?: string;
    private 'allowed_tools'?: Array<string>;
    public skills?: Array<AgentSkill>;
    private 'execution_agency_name'?: string;
    private 'lifecycle_config'?: UpdateAgentRequestBodyLifecycleConfig;
    public observability?: CoreAgentObservabilityConfiguration;
    public tags?: Array<CoreAgentTagItem>;
    public constructor() { 
    }
    public withEnvironmentId(environmentId: string): UpdateAgentRequestBody {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
    public withDescription(description: string): UpdateAgentRequestBody {
        this['description'] = description;
        return this;
    }
    public withModel(model: Array<AgentModelConfig>): UpdateAgentRequestBody {
        this['model'] = model;
        return this;
    }
    public withSystemPrompt(systemPrompt: string): UpdateAgentRequestBody {
        this['system_prompt'] = systemPrompt;
        return this;
    }
    public set systemPrompt(systemPrompt: string  | undefined) {
        this['system_prompt'] = systemPrompt;
    }
    public get systemPrompt(): string | undefined {
        return this['system_prompt'];
    }
    public withAllowedTools(allowedTools: Array<string>): UpdateAgentRequestBody {
        this['allowed_tools'] = allowedTools;
        return this;
    }
    public set allowedTools(allowedTools: Array<string>  | undefined) {
        this['allowed_tools'] = allowedTools;
    }
    public get allowedTools(): Array<string> | undefined {
        return this['allowed_tools'];
    }
    public withSkills(skills: Array<AgentSkill>): UpdateAgentRequestBody {
        this['skills'] = skills;
        return this;
    }
    public withExecutionAgencyName(executionAgencyName: string): UpdateAgentRequestBody {
        this['execution_agency_name'] = executionAgencyName;
        return this;
    }
    public set executionAgencyName(executionAgencyName: string  | undefined) {
        this['execution_agency_name'] = executionAgencyName;
    }
    public get executionAgencyName(): string | undefined {
        return this['execution_agency_name'];
    }
    public withLifecycleConfig(lifecycleConfig: UpdateAgentRequestBodyLifecycleConfig): UpdateAgentRequestBody {
        this['lifecycle_config'] = lifecycleConfig;
        return this;
    }
    public set lifecycleConfig(lifecycleConfig: UpdateAgentRequestBodyLifecycleConfig  | undefined) {
        this['lifecycle_config'] = lifecycleConfig;
    }
    public get lifecycleConfig(): UpdateAgentRequestBodyLifecycleConfig | undefined {
        return this['lifecycle_config'];
    }
    public withObservability(observability: CoreAgentObservabilityConfiguration): UpdateAgentRequestBody {
        this['observability'] = observability;
        return this;
    }
    public withTags(tags: Array<CoreAgentTagItem>): UpdateAgentRequestBody {
        this['tags'] = tags;
        return this;
    }
}