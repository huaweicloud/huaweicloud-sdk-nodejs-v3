import { CoreAgentIdentityConfiguration } from './CoreAgentIdentityConfiguration';
import { CoreAgentModelConfigResp } from './CoreAgentModelConfigResp';
import { CoreAgentObservabilityConfiguration } from './CoreAgentObservabilityConfiguration';
import { CoreAgentResponseBodyLifecycleConfig } from './CoreAgentResponseBodyLifecycleConfig';
import { CoreAgentSkill } from './CoreAgentSkill';
import { CoreAgentTagItem } from './CoreAgentTagItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCoreAgentVersionResponse extends SdkResponse {
    private 'agent_id'?: string;
    public name?: string;
    public description?: string;
    private 'environment_id'?: string;
    private 'agent_gateway_id'?: string;
    public model?: Array<CoreAgentModelConfigResp>;
    private 'system_prompt'?: string;
    private 'allowed_tools'?: Array<string>;
    public skills?: Array<CoreAgentSkill>;
    private 'identity_configuration'?: CoreAgentIdentityConfiguration;
    private 'workload_identity_urn'?: string;
    private 'access_endpoint'?: string;
    private 'execution_agency_name'?: string;
    private 'enable_restricted_credentials'?: boolean;
    private 'lifecycle_config'?: CoreAgentResponseBodyLifecycleConfig;
    public observability?: CoreAgentObservabilityConfiguration;
    private 'latest_version'?: string;
    private 'created_by'?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public tags?: Array<CoreAgentTagItem>;
    public constructor() { 
        super();
    }
    public withAgentId(agentId: string): ShowCoreAgentVersionResponse {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withName(name: string): ShowCoreAgentVersionResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): ShowCoreAgentVersionResponse {
        this['description'] = description;
        return this;
    }
    public withEnvironmentId(environmentId: string): ShowCoreAgentVersionResponse {
        this['environment_id'] = environmentId;
        return this;
    }
    public set environmentId(environmentId: string  | undefined) {
        this['environment_id'] = environmentId;
    }
    public get environmentId(): string | undefined {
        return this['environment_id'];
    }
    public withAgentGatewayId(agentGatewayId: string): ShowCoreAgentVersionResponse {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withModel(model: Array<CoreAgentModelConfigResp>): ShowCoreAgentVersionResponse {
        this['model'] = model;
        return this;
    }
    public withSystemPrompt(systemPrompt: string): ShowCoreAgentVersionResponse {
        this['system_prompt'] = systemPrompt;
        return this;
    }
    public set systemPrompt(systemPrompt: string  | undefined) {
        this['system_prompt'] = systemPrompt;
    }
    public get systemPrompt(): string | undefined {
        return this['system_prompt'];
    }
    public withAllowedTools(allowedTools: Array<string>): ShowCoreAgentVersionResponse {
        this['allowed_tools'] = allowedTools;
        return this;
    }
    public set allowedTools(allowedTools: Array<string>  | undefined) {
        this['allowed_tools'] = allowedTools;
    }
    public get allowedTools(): Array<string> | undefined {
        return this['allowed_tools'];
    }
    public withSkills(skills: Array<CoreAgentSkill>): ShowCoreAgentVersionResponse {
        this['skills'] = skills;
        return this;
    }
    public withIdentityConfiguration(identityConfiguration: CoreAgentIdentityConfiguration): ShowCoreAgentVersionResponse {
        this['identity_configuration'] = identityConfiguration;
        return this;
    }
    public set identityConfiguration(identityConfiguration: CoreAgentIdentityConfiguration  | undefined) {
        this['identity_configuration'] = identityConfiguration;
    }
    public get identityConfiguration(): CoreAgentIdentityConfiguration | undefined {
        return this['identity_configuration'];
    }
    public withWorkloadIdentityUrn(workloadIdentityUrn: string): ShowCoreAgentVersionResponse {
        this['workload_identity_urn'] = workloadIdentityUrn;
        return this;
    }
    public set workloadIdentityUrn(workloadIdentityUrn: string  | undefined) {
        this['workload_identity_urn'] = workloadIdentityUrn;
    }
    public get workloadIdentityUrn(): string | undefined {
        return this['workload_identity_urn'];
    }
    public withAccessEndpoint(accessEndpoint: string): ShowCoreAgentVersionResponse {
        this['access_endpoint'] = accessEndpoint;
        return this;
    }
    public set accessEndpoint(accessEndpoint: string  | undefined) {
        this['access_endpoint'] = accessEndpoint;
    }
    public get accessEndpoint(): string | undefined {
        return this['access_endpoint'];
    }
    public withExecutionAgencyName(executionAgencyName: string): ShowCoreAgentVersionResponse {
        this['execution_agency_name'] = executionAgencyName;
        return this;
    }
    public set executionAgencyName(executionAgencyName: string  | undefined) {
        this['execution_agency_name'] = executionAgencyName;
    }
    public get executionAgencyName(): string | undefined {
        return this['execution_agency_name'];
    }
    public withEnableRestrictedCredentials(enableRestrictedCredentials: boolean): ShowCoreAgentVersionResponse {
        this['enable_restricted_credentials'] = enableRestrictedCredentials;
        return this;
    }
    public set enableRestrictedCredentials(enableRestrictedCredentials: boolean  | undefined) {
        this['enable_restricted_credentials'] = enableRestrictedCredentials;
    }
    public get enableRestrictedCredentials(): boolean | undefined {
        return this['enable_restricted_credentials'];
    }
    public withLifecycleConfig(lifecycleConfig: CoreAgentResponseBodyLifecycleConfig): ShowCoreAgentVersionResponse {
        this['lifecycle_config'] = lifecycleConfig;
        return this;
    }
    public set lifecycleConfig(lifecycleConfig: CoreAgentResponseBodyLifecycleConfig  | undefined) {
        this['lifecycle_config'] = lifecycleConfig;
    }
    public get lifecycleConfig(): CoreAgentResponseBodyLifecycleConfig | undefined {
        return this['lifecycle_config'];
    }
    public withObservability(observability: CoreAgentObservabilityConfiguration): ShowCoreAgentVersionResponse {
        this['observability'] = observability;
        return this;
    }
    public withLatestVersion(latestVersion: string): ShowCoreAgentVersionResponse {
        this['latest_version'] = latestVersion;
        return this;
    }
    public set latestVersion(latestVersion: string  | undefined) {
        this['latest_version'] = latestVersion;
    }
    public get latestVersion(): string | undefined {
        return this['latest_version'];
    }
    public withCreatedBy(createdBy: string): ShowCoreAgentVersionResponse {
        this['created_by'] = createdBy;
        return this;
    }
    public set createdBy(createdBy: string  | undefined) {
        this['created_by'] = createdBy;
    }
    public get createdBy(): string | undefined {
        return this['created_by'];
    }
    public withCreatedAt(createdAt: Date): ShowCoreAgentVersionResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): ShowCoreAgentVersionResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withTags(tags: Array<CoreAgentTagItem>): ShowCoreAgentVersionResponse {
        this['tags'] = tags;
        return this;
    }
}