import { CoreToolsObservability } from './CoreToolsObservability';
import { CoreToolsOutboundNetwork } from './CoreToolsOutboundNetwork';
import { CoreToolsTag } from './CoreToolsTag';
import { CreateCoreCodeInterpreterRequestBodyRootCaCertificates } from './CreateCoreCodeInterpreterRequestBodyRootCaCertificates';


export class CreateCoreCodeInterpreterRequestBody {
    public name?: string;
    public description?: string;
    private 'auth_type'?: CreateCoreCodeInterpreterRequestBodyAuthTypeEnum | string;
    private 'is_check_permission'?: boolean;
    private 'api_key_name'?: string;
    private 'execution_agency_name'?: string;
    public observability?: CoreToolsObservability;
    private 'network_config'?: CoreToolsOutboundNetwork;
    private 'agent_gateway_id'?: string;
    public tags?: Array<CoreToolsTag>;
    private 'root_ca_certificates'?: Array<CreateCoreCodeInterpreterRequestBodyRootCaCertificates>;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withName(name: string): CreateCoreCodeInterpreterRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateCoreCodeInterpreterRequestBody {
        this['description'] = description;
        return this;
    }
    public withAuthType(authType: CreateCoreCodeInterpreterRequestBodyAuthTypeEnum | string): CreateCoreCodeInterpreterRequestBody {
        this['auth_type'] = authType;
        return this;
    }
    public set authType(authType: CreateCoreCodeInterpreterRequestBodyAuthTypeEnum | string  | undefined) {
        this['auth_type'] = authType;
    }
    public get authType(): CreateCoreCodeInterpreterRequestBodyAuthTypeEnum | string | undefined {
        return this['auth_type'];
    }
    public withIsCheckPermission(isCheckPermission: boolean): CreateCoreCodeInterpreterRequestBody {
        this['is_check_permission'] = isCheckPermission;
        return this;
    }
    public set isCheckPermission(isCheckPermission: boolean  | undefined) {
        this['is_check_permission'] = isCheckPermission;
    }
    public get isCheckPermission(): boolean | undefined {
        return this['is_check_permission'];
    }
    public withApiKeyName(apiKeyName: string): CreateCoreCodeInterpreterRequestBody {
        this['api_key_name'] = apiKeyName;
        return this;
    }
    public set apiKeyName(apiKeyName: string  | undefined) {
        this['api_key_name'] = apiKeyName;
    }
    public get apiKeyName(): string | undefined {
        return this['api_key_name'];
    }
    public withExecutionAgencyName(executionAgencyName: string): CreateCoreCodeInterpreterRequestBody {
        this['execution_agency_name'] = executionAgencyName;
        return this;
    }
    public set executionAgencyName(executionAgencyName: string  | undefined) {
        this['execution_agency_name'] = executionAgencyName;
    }
    public get executionAgencyName(): string | undefined {
        return this['execution_agency_name'];
    }
    public withObservability(observability: CoreToolsObservability): CreateCoreCodeInterpreterRequestBody {
        this['observability'] = observability;
        return this;
    }
    public withNetworkConfig(networkConfig: CoreToolsOutboundNetwork): CreateCoreCodeInterpreterRequestBody {
        this['network_config'] = networkConfig;
        return this;
    }
    public set networkConfig(networkConfig: CoreToolsOutboundNetwork  | undefined) {
        this['network_config'] = networkConfig;
    }
    public get networkConfig(): CoreToolsOutboundNetwork | undefined {
        return this['network_config'];
    }
    public withAgentGatewayId(agentGatewayId: string): CreateCoreCodeInterpreterRequestBody {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withTags(tags: Array<CoreToolsTag>): CreateCoreCodeInterpreterRequestBody {
        this['tags'] = tags;
        return this;
    }
    public withRootCaCertificates(rootCaCertificates: Array<CreateCoreCodeInterpreterRequestBodyRootCaCertificates>): CreateCoreCodeInterpreterRequestBody {
        this['root_ca_certificates'] = rootCaCertificates;
        return this;
    }
    public set rootCaCertificates(rootCaCertificates: Array<CreateCoreCodeInterpreterRequestBodyRootCaCertificates>  | undefined) {
        this['root_ca_certificates'] = rootCaCertificates;
    }
    public get rootCaCertificates(): Array<CreateCoreCodeInterpreterRequestBodyRootCaCertificates> | undefined {
        return this['root_ca_certificates'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateCoreCodeInterpreterRequestBodyAuthTypeEnum {
    API_KEY = 'API_KEY',
    IAM = 'IAM'
}
