import { CoreRunArtifactSource } from './CoreRunArtifactSource';
import { CoreRunEnvironmentVariable } from './CoreRunEnvironmentVariable';
import { CoreRunIdentityCreateReqBody } from './CoreRunIdentityCreateReqBody';
import { CoreRunInvokeConfig } from './CoreRunInvokeConfig';
import { CoreRunLifecycleConfig } from './CoreRunLifecycleConfig';
import { CoreRunObservability } from './CoreRunObservability';
import { CoreRunOutboundNetwork } from './CoreRunOutboundNetwork';
import { CoreRunStorageConfig } from './CoreRunStorageConfig';
import { CoreRunTagItem } from './CoreRunTagItem';
import { CoreRuntimeSpecsReq } from './CoreRuntimeSpecsReq';


export class CreateCoreRuntimeRequestBody {
    public name?: string;
    public description?: string;
    private 'artifact_source'?: CoreRunArtifactSource;
    private 'environment_variables'?: Array<CoreRunEnvironmentVariable>;
    private 'identity_configuration'?: CoreRunIdentityCreateReqBody;
    private 'execution_agency_name'?: string;
    private 'network_config'?: CoreRunOutboundNetwork;
    private 'agent_gateway_id'?: string;
    private 'invoke_config'?: CoreRunInvokeConfig;
    public observability?: CoreRunObservability;
    private 'storage_config'?: CoreRunStorageConfig;
    public tags?: Array<CoreRunTagItem>;
    public arch?: CreateCoreRuntimeRequestBodyArchEnum | string;
    private 'lifecycle_config'?: CoreRunLifecycleConfig;
    public specs?: CoreRuntimeSpecsReq;
    public constructor(name?: string, artifactSource?: CoreRunArtifactSource, identityConfiguration?: CoreRunIdentityCreateReqBody) { 
        this['name'] = name;
        this['artifact_source'] = artifactSource;
        this['identity_configuration'] = identityConfiguration;
    }
    public withName(name: string): CreateCoreRuntimeRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateCoreRuntimeRequestBody {
        this['description'] = description;
        return this;
    }
    public withArtifactSource(artifactSource: CoreRunArtifactSource): CreateCoreRuntimeRequestBody {
        this['artifact_source'] = artifactSource;
        return this;
    }
    public set artifactSource(artifactSource: CoreRunArtifactSource  | undefined) {
        this['artifact_source'] = artifactSource;
    }
    public get artifactSource(): CoreRunArtifactSource | undefined {
        return this['artifact_source'];
    }
    public withEnvironmentVariables(environmentVariables: Array<CoreRunEnvironmentVariable>): CreateCoreRuntimeRequestBody {
        this['environment_variables'] = environmentVariables;
        return this;
    }
    public set environmentVariables(environmentVariables: Array<CoreRunEnvironmentVariable>  | undefined) {
        this['environment_variables'] = environmentVariables;
    }
    public get environmentVariables(): Array<CoreRunEnvironmentVariable> | undefined {
        return this['environment_variables'];
    }
    public withIdentityConfiguration(identityConfiguration: CoreRunIdentityCreateReqBody): CreateCoreRuntimeRequestBody {
        this['identity_configuration'] = identityConfiguration;
        return this;
    }
    public set identityConfiguration(identityConfiguration: CoreRunIdentityCreateReqBody  | undefined) {
        this['identity_configuration'] = identityConfiguration;
    }
    public get identityConfiguration(): CoreRunIdentityCreateReqBody | undefined {
        return this['identity_configuration'];
    }
    public withExecutionAgencyName(executionAgencyName: string): CreateCoreRuntimeRequestBody {
        this['execution_agency_name'] = executionAgencyName;
        return this;
    }
    public set executionAgencyName(executionAgencyName: string  | undefined) {
        this['execution_agency_name'] = executionAgencyName;
    }
    public get executionAgencyName(): string | undefined {
        return this['execution_agency_name'];
    }
    public withNetworkConfig(networkConfig: CoreRunOutboundNetwork): CreateCoreRuntimeRequestBody {
        this['network_config'] = networkConfig;
        return this;
    }
    public set networkConfig(networkConfig: CoreRunOutboundNetwork  | undefined) {
        this['network_config'] = networkConfig;
    }
    public get networkConfig(): CoreRunOutboundNetwork | undefined {
        return this['network_config'];
    }
    public withAgentGatewayId(agentGatewayId: string): CreateCoreRuntimeRequestBody {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withInvokeConfig(invokeConfig: CoreRunInvokeConfig): CreateCoreRuntimeRequestBody {
        this['invoke_config'] = invokeConfig;
        return this;
    }
    public set invokeConfig(invokeConfig: CoreRunInvokeConfig  | undefined) {
        this['invoke_config'] = invokeConfig;
    }
    public get invokeConfig(): CoreRunInvokeConfig | undefined {
        return this['invoke_config'];
    }
    public withObservability(observability: CoreRunObservability): CreateCoreRuntimeRequestBody {
        this['observability'] = observability;
        return this;
    }
    public withStorageConfig(storageConfig: CoreRunStorageConfig): CreateCoreRuntimeRequestBody {
        this['storage_config'] = storageConfig;
        return this;
    }
    public set storageConfig(storageConfig: CoreRunStorageConfig  | undefined) {
        this['storage_config'] = storageConfig;
    }
    public get storageConfig(): CoreRunStorageConfig | undefined {
        return this['storage_config'];
    }
    public withTags(tags: Array<CoreRunTagItem>): CreateCoreRuntimeRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withArch(arch: CreateCoreRuntimeRequestBodyArchEnum | string): CreateCoreRuntimeRequestBody {
        this['arch'] = arch;
        return this;
    }
    public withLifecycleConfig(lifecycleConfig: CoreRunLifecycleConfig): CreateCoreRuntimeRequestBody {
        this['lifecycle_config'] = lifecycleConfig;
        return this;
    }
    public set lifecycleConfig(lifecycleConfig: CoreRunLifecycleConfig  | undefined) {
        this['lifecycle_config'] = lifecycleConfig;
    }
    public get lifecycleConfig(): CoreRunLifecycleConfig | undefined {
        return this['lifecycle_config'];
    }
    public withSpecs(specs: CoreRuntimeSpecsReq): CreateCoreRuntimeRequestBody {
        this['specs'] = specs;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateCoreRuntimeRequestBodyArchEnum {
    ARM64 = 'arm64',
    X86_64 = 'x86_64'
}
