import { CoreHealthCheckConfig } from './CoreHealthCheckConfig';
import { CoreRunArtifactSourceResp } from './CoreRunArtifactSourceResp';
import { CoreRunEnvironmentVariableResp } from './CoreRunEnvironmentVariableResp';
import { CoreRunInvokeConfigResp } from './CoreRunInvokeConfigResp';
import { CoreRunLifecycleConfig } from './CoreRunLifecycleConfig';
import { CoreRunObservabilityResp } from './CoreRunObservabilityResp';
import { CoreRunOutboundNetworkResp } from './CoreRunOutboundNetworkResp';
import { CoreRunStorageConfig } from './CoreRunStorageConfig';
import { CoreRuntimeSpecsResp } from './CoreRuntimeSpecsResp';


export class CoreRunRuntimeVersion {
    public version?: string;
    public description?: string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    private 'artifact_source'?: CoreRunArtifactSourceResp;
    private 'network_config'?: CoreRunOutboundNetworkResp;
    private 'environment_variables'?: Array<CoreRunEnvironmentVariableResp>;
    private 'invoke_config'?: CoreRunInvokeConfigResp;
    public observability?: CoreRunObservabilityResp;
    private 'storage_config'?: CoreRunStorageConfig;
    private 'health_config'?: CoreHealthCheckConfig;
    private 'enable_restricted_credentials'?: boolean;
    private 'lifecycle_config'?: CoreRunLifecycleConfig;
    public specs?: CoreRuntimeSpecsResp;
    public constructor() { 
    }
    public withVersion(version: string): CoreRunRuntimeVersion {
        this['version'] = version;
        return this;
    }
    public withDescription(description: string): CoreRunRuntimeVersion {
        this['description'] = description;
        return this;
    }
    public withCreatedAt(createdAt: Date): CoreRunRuntimeVersion {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CoreRunRuntimeVersion {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withArtifactSource(artifactSource: CoreRunArtifactSourceResp): CoreRunRuntimeVersion {
        this['artifact_source'] = artifactSource;
        return this;
    }
    public set artifactSource(artifactSource: CoreRunArtifactSourceResp  | undefined) {
        this['artifact_source'] = artifactSource;
    }
    public get artifactSource(): CoreRunArtifactSourceResp | undefined {
        return this['artifact_source'];
    }
    public withNetworkConfig(networkConfig: CoreRunOutboundNetworkResp): CoreRunRuntimeVersion {
        this['network_config'] = networkConfig;
        return this;
    }
    public set networkConfig(networkConfig: CoreRunOutboundNetworkResp  | undefined) {
        this['network_config'] = networkConfig;
    }
    public get networkConfig(): CoreRunOutboundNetworkResp | undefined {
        return this['network_config'];
    }
    public withEnvironmentVariables(environmentVariables: Array<CoreRunEnvironmentVariableResp>): CoreRunRuntimeVersion {
        this['environment_variables'] = environmentVariables;
        return this;
    }
    public set environmentVariables(environmentVariables: Array<CoreRunEnvironmentVariableResp>  | undefined) {
        this['environment_variables'] = environmentVariables;
    }
    public get environmentVariables(): Array<CoreRunEnvironmentVariableResp> | undefined {
        return this['environment_variables'];
    }
    public withInvokeConfig(invokeConfig: CoreRunInvokeConfigResp): CoreRunRuntimeVersion {
        this['invoke_config'] = invokeConfig;
        return this;
    }
    public set invokeConfig(invokeConfig: CoreRunInvokeConfigResp  | undefined) {
        this['invoke_config'] = invokeConfig;
    }
    public get invokeConfig(): CoreRunInvokeConfigResp | undefined {
        return this['invoke_config'];
    }
    public withObservability(observability: CoreRunObservabilityResp): CoreRunRuntimeVersion {
        this['observability'] = observability;
        return this;
    }
    public withStorageConfig(storageConfig: CoreRunStorageConfig): CoreRunRuntimeVersion {
        this['storage_config'] = storageConfig;
        return this;
    }
    public set storageConfig(storageConfig: CoreRunStorageConfig  | undefined) {
        this['storage_config'] = storageConfig;
    }
    public get storageConfig(): CoreRunStorageConfig | undefined {
        return this['storage_config'];
    }
    public withHealthConfig(healthConfig: CoreHealthCheckConfig): CoreRunRuntimeVersion {
        this['health_config'] = healthConfig;
        return this;
    }
    public set healthConfig(healthConfig: CoreHealthCheckConfig  | undefined) {
        this['health_config'] = healthConfig;
    }
    public get healthConfig(): CoreHealthCheckConfig | undefined {
        return this['health_config'];
    }
    public withEnableRestrictedCredentials(enableRestrictedCredentials: boolean): CoreRunRuntimeVersion {
        this['enable_restricted_credentials'] = enableRestrictedCredentials;
        return this;
    }
    public set enableRestrictedCredentials(enableRestrictedCredentials: boolean  | undefined) {
        this['enable_restricted_credentials'] = enableRestrictedCredentials;
    }
    public get enableRestrictedCredentials(): boolean | undefined {
        return this['enable_restricted_credentials'];
    }
    public withLifecycleConfig(lifecycleConfig: CoreRunLifecycleConfig): CoreRunRuntimeVersion {
        this['lifecycle_config'] = lifecycleConfig;
        return this;
    }
    public set lifecycleConfig(lifecycleConfig: CoreRunLifecycleConfig  | undefined) {
        this['lifecycle_config'] = lifecycleConfig;
    }
    public get lifecycleConfig(): CoreRunLifecycleConfig | undefined {
        return this['lifecycle_config'];
    }
    public withSpecs(specs: CoreRuntimeSpecsResp): CoreRunRuntimeVersion {
        this['specs'] = specs;
        return this;
    }
}