import { CoreAgentIdentityConfiguration } from './CoreAgentIdentityConfiguration';
import { CoreAgentModelConfig } from './CoreAgentModelConfig';
import { CoreAgentObservabilityConfiguration } from './CoreAgentObservabilityConfiguration';
import { CoreAgentSkill } from './CoreAgentSkill';
import { CoreAgentTagItem } from './CoreAgentTagItem';
import { CreateCoreAgentRequestBodyLifecycleConfig } from './CreateCoreAgentRequestBodyLifecycleConfig';


export class CreateCoreAgentRequestBody {
    public name?: string;
    public description?: string;
    private 'environment_id'?: string;
    private 'agent_gateway_id'?: string;
    public model?: Array<CoreAgentModelConfig>;
    private 'system_prompt'?: string;
    private 'allowed_tools'?: Array<string>;
    public skills?: Array<CoreAgentSkill>;
    private 'identity_configuration'?: CoreAgentIdentityConfiguration;
    private 'execution_agency_name'?: string;
    private 'enable_restricted_credentials'?: boolean;
    private 'lifecycle_config'?: CreateCoreAgentRequestBodyLifecycleConfig;
    public observability?: CoreAgentObservabilityConfiguration;
    public tags?: Array<CoreAgentTagItem>;
    public constructor(name?: string, environmentId?: string, model?: Array<CoreAgentModelConfig>) { 
        this['name'] = name;
        this['environment_id'] = environmentId;
        this['model'] = model;
    }
    public withName(name: string): CreateCoreAgentRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateCoreAgentRequestBody {
        this['description'] = description;
        return this;
    }
    public withEnvironmentId(environmentId: string): CreateCoreAgentRequestBody {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
    public withAgentGatewayId(agentGatewayId: string): CreateCoreAgentRequestBody {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withModel(model: Array<CoreAgentModelConfig>): CreateCoreAgentRequestBody {
        this['model'] = model;
        return this;
    }
    public withSystemPrompt(systemPrompt: string): CreateCoreAgentRequestBody {
        this['system_prompt'] = systemPrompt;
        return this;
    }
    public set systemPrompt(systemPrompt: string  | undefined) {
        this['system_prompt'] = systemPrompt;
    }
    public get systemPrompt(): string | undefined {
        return this['system_prompt'];
    }
    public withAllowedTools(allowedTools: Array<string>): CreateCoreAgentRequestBody {
        this['allowed_tools'] = allowedTools;
        return this;
    }
    public set allowedTools(allowedTools: Array<string>  | undefined) {
        this['allowed_tools'] = allowedTools;
    }
    public get allowedTools(): Array<string> | undefined {
        return this['allowed_tools'];
    }
    public withSkills(skills: Array<CoreAgentSkill>): CreateCoreAgentRequestBody {
        this['skills'] = skills;
        return this;
    }
    public withIdentityConfiguration(identityConfiguration: CoreAgentIdentityConfiguration): CreateCoreAgentRequestBody {
        this['identity_configuration'] = identityConfiguration;
        return this;
    }
    public set identityConfiguration(identityConfiguration: CoreAgentIdentityConfiguration  | undefined) {
        this['identity_configuration'] = identityConfiguration;
    }
    public get identityConfiguration(): CoreAgentIdentityConfiguration | undefined {
        return this['identity_configuration'];
    }
    public withExecutionAgencyName(executionAgencyName: string): CreateCoreAgentRequestBody {
        this['execution_agency_name'] = executionAgencyName;
        return this;
    }
    public set executionAgencyName(executionAgencyName: string  | undefined) {
        this['execution_agency_name'] = executionAgencyName;
    }
    public get executionAgencyName(): string | undefined {
        return this['execution_agency_name'];
    }
    public withEnableRestrictedCredentials(enableRestrictedCredentials: boolean): CreateCoreAgentRequestBody {
        this['enable_restricted_credentials'] = enableRestrictedCredentials;
        return this;
    }
    public set enableRestrictedCredentials(enableRestrictedCredentials: boolean  | undefined) {
        this['enable_restricted_credentials'] = enableRestrictedCredentials;
    }
    public get enableRestrictedCredentials(): boolean | undefined {
        return this['enable_restricted_credentials'];
    }
    public withLifecycleConfig(lifecycleConfig: CreateCoreAgentRequestBodyLifecycleConfig): CreateCoreAgentRequestBody {
        this['lifecycle_config'] = lifecycleConfig;
        return this;
    }
    public set lifecycleConfig(lifecycleConfig: CreateCoreAgentRequestBodyLifecycleConfig  | undefined) {
        this['lifecycle_config'] = lifecycleConfig;
    }
    public get lifecycleConfig(): CreateCoreAgentRequestBodyLifecycleConfig | undefined {
        return this['lifecycle_config'];
    }
    public withObservability(observability: CoreAgentObservabilityConfiguration): CreateCoreAgentRequestBody {
        this['observability'] = observability;
        return this;
    }
    public withTags(tags: Array<CoreAgentTagItem>): CreateCoreAgentRequestBody {
        this['tags'] = tags;
        return this;
    }
}