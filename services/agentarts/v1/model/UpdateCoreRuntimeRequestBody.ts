import { CoreRunArtifactSource } from './CoreRunArtifactSource';
import { CoreRunEnvironmentVariable } from './CoreRunEnvironmentVariable';
import { CoreRunLifecycleConfig } from './CoreRunLifecycleConfig';
import { CoreRunObservability } from './CoreRunObservability';
import { CoreRunStorageConfig } from './CoreRunStorageConfig';
import { CoreRunTagItem } from './CoreRunTagItem';
import { CoreRuntimeSpecsReq } from './CoreRuntimeSpecsReq';
import { UpdateCoreRunInvokeConfig } from './UpdateCoreRunInvokeConfig';


export class UpdateCoreRuntimeRequestBody {
    public version?: string;
    public description?: string;
    private 'artifact_source'?: CoreRunArtifactSource;
    private 'environment_variables'?: Array<CoreRunEnvironmentVariable>;
    private 'invoke_config'?: UpdateCoreRunInvokeConfig;
    public observability?: CoreRunObservability;
    private 'storage_config'?: CoreRunStorageConfig;
    public tags?: Array<CoreRunTagItem>;
    private 'execution_agency_name'?: string;
    private 'lifecycle_config'?: CoreRunLifecycleConfig;
    public specs?: CoreRuntimeSpecsReq;
    public constructor() { 
    }
    public withVersion(version: string): UpdateCoreRuntimeRequestBody {
        this['version'] = version;
        return this;
    }
    public withDescription(description: string): UpdateCoreRuntimeRequestBody {
        this['description'] = description;
        return this;
    }
    public withArtifactSource(artifactSource: CoreRunArtifactSource): UpdateCoreRuntimeRequestBody {
        this['artifact_source'] = artifactSource;
        return this;
    }
    public set artifactSource(artifactSource: CoreRunArtifactSource  | undefined) {
        this['artifact_source'] = artifactSource;
    }
    public get artifactSource(): CoreRunArtifactSource | undefined {
        return this['artifact_source'];
    }
    public withEnvironmentVariables(environmentVariables: Array<CoreRunEnvironmentVariable>): UpdateCoreRuntimeRequestBody {
        this['environment_variables'] = environmentVariables;
        return this;
    }
    public set environmentVariables(environmentVariables: Array<CoreRunEnvironmentVariable>  | undefined) {
        this['environment_variables'] = environmentVariables;
    }
    public get environmentVariables(): Array<CoreRunEnvironmentVariable> | undefined {
        return this['environment_variables'];
    }
    public withInvokeConfig(invokeConfig: UpdateCoreRunInvokeConfig): UpdateCoreRuntimeRequestBody {
        this['invoke_config'] = invokeConfig;
        return this;
    }
    public set invokeConfig(invokeConfig: UpdateCoreRunInvokeConfig  | undefined) {
        this['invoke_config'] = invokeConfig;
    }
    public get invokeConfig(): UpdateCoreRunInvokeConfig | undefined {
        return this['invoke_config'];
    }
    public withObservability(observability: CoreRunObservability): UpdateCoreRuntimeRequestBody {
        this['observability'] = observability;
        return this;
    }
    public withStorageConfig(storageConfig: CoreRunStorageConfig): UpdateCoreRuntimeRequestBody {
        this['storage_config'] = storageConfig;
        return this;
    }
    public set storageConfig(storageConfig: CoreRunStorageConfig  | undefined) {
        this['storage_config'] = storageConfig;
    }
    public get storageConfig(): CoreRunStorageConfig | undefined {
        return this['storage_config'];
    }
    public withTags(tags: Array<CoreRunTagItem>): UpdateCoreRuntimeRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withExecutionAgencyName(executionAgencyName: string): UpdateCoreRuntimeRequestBody {
        this['execution_agency_name'] = executionAgencyName;
        return this;
    }
    public set executionAgencyName(executionAgencyName: string  | undefined) {
        this['execution_agency_name'] = executionAgencyName;
    }
    public get executionAgencyName(): string | undefined {
        return this['execution_agency_name'];
    }
    public withLifecycleConfig(lifecycleConfig: CoreRunLifecycleConfig): UpdateCoreRuntimeRequestBody {
        this['lifecycle_config'] = lifecycleConfig;
        return this;
    }
    public set lifecycleConfig(lifecycleConfig: CoreRunLifecycleConfig  | undefined) {
        this['lifecycle_config'] = lifecycleConfig;
    }
    public get lifecycleConfig(): CoreRunLifecycleConfig | undefined {
        return this['lifecycle_config'];
    }
    public withSpecs(specs: CoreRuntimeSpecsReq): UpdateCoreRuntimeRequestBody {
        this['specs'] = specs;
        return this;
    }
}