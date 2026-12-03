import { CoreAgentModelConfig } from './CoreAgentModelConfig';
import { CoreAgentObservabilityConfiguration } from './CoreAgentObservabilityConfiguration';
import { CoreAgentSkill } from './CoreAgentSkill';
import { CoreAgentTagItem } from './CoreAgentTagItem';
import { UpdateCoreAgentRequestBodyLifecycleConfig } from './UpdateCoreAgentRequestBodyLifecycleConfig';


export class UpdateCoreAgentRequestBody {
    private 'environment_id'?: string;
    public description?: string;
    public model?: Array<CoreAgentModelConfig>;
    private 'system_prompt'?: string;
    private 'allowed_tools'?: Array<string>;
    public skills?: Array<CoreAgentSkill>;
    private 'execution_agency_name'?: string;
    private 'enable_restricted_credentials'?: boolean;
    private 'lifecycle_config'?: UpdateCoreAgentRequestBodyLifecycleConfig;
    public observability?: CoreAgentObservabilityConfiguration;
    public tags?: Array<CoreAgentTagItem>;
    public constructor() { 
    }
    public withEnvironmentId(environmentId: string): UpdateCoreAgentRequestBody {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
    public withDescription(description: string): UpdateCoreAgentRequestBody {
        this['description'] = description;
        return this;
    }
    public withModel(model: Array<CoreAgentModelConfig>): UpdateCoreAgentRequestBody {
        this['model'] = model;
        return this;
    }
    public withSystemPrompt(systemPrompt: string): UpdateCoreAgentRequestBody {
        this['system_prompt'] = systemPrompt;
        return this;
    }
    public set systemPrompt(systemPrompt: string  | undefined) {
        this['system_prompt'] = systemPrompt;
    }
    public get systemPrompt(): string | undefined {
        return this['system_prompt'];
    }
    public withAllowedTools(allowedTools: Array<string>): UpdateCoreAgentRequestBody {
        this['allowed_tools'] = allowedTools;
        return this;
    }
    public set allowedTools(allowedTools: Array<string>  | undefined) {
        this['allowed_tools'] = allowedTools;
    }
    public get allowedTools(): Array<string> | undefined {
        return this['allowed_tools'];
    }
    public withSkills(skills: Array<CoreAgentSkill>): UpdateCoreAgentRequestBody {
        this['skills'] = skills;
        return this;
    }
    public withExecutionAgencyName(executionAgencyName: string): UpdateCoreAgentRequestBody {
        this['execution_agency_name'] = executionAgencyName;
        return this;
    }
    public set executionAgencyName(executionAgencyName: string  | undefined) {
        this['execution_agency_name'] = executionAgencyName;
    }
    public get executionAgencyName(): string | undefined {
        return this['execution_agency_name'];
    }
    public withEnableRestrictedCredentials(enableRestrictedCredentials: boolean): UpdateCoreAgentRequestBody {
        this['enable_restricted_credentials'] = enableRestrictedCredentials;
        return this;
    }
    public set enableRestrictedCredentials(enableRestrictedCredentials: boolean  | undefined) {
        this['enable_restricted_credentials'] = enableRestrictedCredentials;
    }
    public get enableRestrictedCredentials(): boolean | undefined {
        return this['enable_restricted_credentials'];
    }
    public withLifecycleConfig(lifecycleConfig: UpdateCoreAgentRequestBodyLifecycleConfig): UpdateCoreAgentRequestBody {
        this['lifecycle_config'] = lifecycleConfig;
        return this;
    }
    public set lifecycleConfig(lifecycleConfig: UpdateCoreAgentRequestBodyLifecycleConfig  | undefined) {
        this['lifecycle_config'] = lifecycleConfig;
    }
    public get lifecycleConfig(): UpdateCoreAgentRequestBodyLifecycleConfig | undefined {
        return this['lifecycle_config'];
    }
    public withObservability(observability: CoreAgentObservabilityConfiguration): UpdateCoreAgentRequestBody {
        this['observability'] = observability;
        return this;
    }
    public withTags(tags: Array<CoreAgentTagItem>): UpdateCoreAgentRequestBody {
        this['tags'] = tags;
        return this;
    }
}