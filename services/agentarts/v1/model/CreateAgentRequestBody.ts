import { AgentModelConfig } from './AgentModelConfig';
import { AgentSkill } from './AgentSkill';
import { CoreAgentIdentityConfiguration } from './CoreAgentIdentityConfiguration';
import { CoreAgentObservabilityConfiguration } from './CoreAgentObservabilityConfiguration';
import { CoreAgentTagItem } from './CoreAgentTagItem';
import { CreateAgentRequestBodyLifecycleConfig } from './CreateAgentRequestBodyLifecycleConfig';


export class CreateAgentRequestBody {
    public name?: string;
    public description?: string;
    private 'environment_id'?: string;
    private 'agent_gateway_id'?: string;
    public model?: Array<AgentModelConfig>;
    private 'system_prompt'?: string;
    private 'allowed_tools'?: Array<string>;
    public skills?: Array<AgentSkill>;
    private 'identity_configuration'?: CoreAgentIdentityConfiguration;
    private 'execution_agency_name'?: string;
    private 'lifecycle_config'?: CreateAgentRequestBodyLifecycleConfig;
    public observability?: CoreAgentObservabilityConfiguration;
    public tags?: Array<CoreAgentTagItem>;
    public constructor(name?: string, environmentId?: string, model?: Array<AgentModelConfig>) { 
        this['name'] = name;
        this['environment_id'] = environmentId;
        this['model'] = model;
    }
    public withName(name: string): CreateAgentRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateAgentRequestBody {
        this['description'] = description;
        return this;
    }
    public withEnvironmentId(environmentId: string): CreateAgentRequestBody {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
    public withAgentGatewayId(agentGatewayId: string): CreateAgentRequestBody {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withModel(model: Array<AgentModelConfig>): CreateAgentRequestBody {
        this['model'] = model;
        return this;
    }
    public withSystemPrompt(systemPrompt: string): CreateAgentRequestBody {
        this['system_prompt'] = systemPrompt;
        return this;
    }
    public set systemPrompt(systemPrompt: string  | undefined) {
        this['system_prompt'] = systemPrompt;
    }
    public get systemPrompt(): string | undefined {
        return this['system_prompt'];
    }
    public withAllowedTools(allowedTools: Array<string>): CreateAgentRequestBody {
        this['allowed_tools'] = allowedTools;
        return this;
    }
    public set allowedTools(allowedTools: Array<string>  | undefined) {
        this['allowed_tools'] = allowedTools;
    }
    public get allowedTools(): Array<string> | undefined {
        return this['allowed_tools'];
    }
    public withSkills(skills: Array<AgentSkill>): CreateAgentRequestBody {
        this['skills'] = skills;
        return this;
    }
    public withIdentityConfiguration(identityConfiguration: CoreAgentIdentityConfiguration): CreateAgentRequestBody {
        this['identity_configuration'] = identityConfiguration;
        return this;
    }
    public set identityConfiguration(identityConfiguration: CoreAgentIdentityConfiguration  | undefined) {
        this['identity_configuration'] = identityConfiguration;
    }
    public get identityConfiguration(): CoreAgentIdentityConfiguration | undefined {
        return this['identity_configuration'];
    }
    public withExecutionAgencyName(executionAgencyName: string): CreateAgentRequestBody {
        this['execution_agency_name'] = executionAgencyName;
        return this;
    }
    public set executionAgencyName(executionAgencyName: string  | undefined) {
        this['execution_agency_name'] = executionAgencyName;
    }
    public get executionAgencyName(): string | undefined {
        return this['execution_agency_name'];
    }
    public withLifecycleConfig(lifecycleConfig: CreateAgentRequestBodyLifecycleConfig): CreateAgentRequestBody {
        this['lifecycle_config'] = lifecycleConfig;
        return this;
    }
    public set lifecycleConfig(lifecycleConfig: CreateAgentRequestBodyLifecycleConfig  | undefined) {
        this['lifecycle_config'] = lifecycleConfig;
    }
    public get lifecycleConfig(): CreateAgentRequestBodyLifecycleConfig | undefined {
        return this['lifecycle_config'];
    }
    public withObservability(observability: CoreAgentObservabilityConfiguration): CreateAgentRequestBody {
        this['observability'] = observability;
        return this;
    }
    public withTags(tags: Array<CoreAgentTagItem>): CreateAgentRequestBody {
        this['tags'] = tags;
        return this;
    }
}