import { OpsThirdPartyAgentApiConfig } from './OpsThirdPartyAgentApiConfig';
import { OpsThirdPartyAgentAuthConfig } from './OpsThirdPartyAgentAuthConfig';
import { OpsThirdPartyAgentResponseConfig } from './OpsThirdPartyAgentResponseConfig';


export class DebugOpsThirdPartyAgentRequestBody {
    public type?: DebugOpsThirdPartyAgentRequestBodyTypeEnum | string;
    public description?: string;
    private 'agent_name'?: string;
    private 'runtime_id'?: string;
    private 'api_config'?: OpsThirdPartyAgentApiConfig;
    private 'auth_config'?: OpsThirdPartyAgentAuthConfig;
    private 'response_config'?: OpsThirdPartyAgentResponseConfig;
    public timeout?: number;
    public variables?: { [key: string]: string; };
    public constructor(type?: string, apiConfig?: OpsThirdPartyAgentApiConfig, responseConfig?: OpsThirdPartyAgentResponseConfig) { 
        this['type'] = type;
        this['api_config'] = apiConfig;
        this['response_config'] = responseConfig;
    }
    public withType(type: DebugOpsThirdPartyAgentRequestBodyTypeEnum | string): DebugOpsThirdPartyAgentRequestBody {
        this['type'] = type;
        return this;
    }
    public withDescription(description: string): DebugOpsThirdPartyAgentRequestBody {
        this['description'] = description;
        return this;
    }
    public withAgentName(agentName: string): DebugOpsThirdPartyAgentRequestBody {
        this['agent_name'] = agentName;
        return this;
    }
    public set agentName(agentName: string  | undefined) {
        this['agent_name'] = agentName;
    }
    public get agentName(): string | undefined {
        return this['agent_name'];
    }
    public withRuntimeId(runtimeId: string): DebugOpsThirdPartyAgentRequestBody {
        this['runtime_id'] = runtimeId;
        return this;
    }
    public set runtimeId(runtimeId: string  | undefined) {
        this['runtime_id'] = runtimeId;
    }
    public get runtimeId(): string | undefined {
        return this['runtime_id'];
    }
    public withApiConfig(apiConfig: OpsThirdPartyAgentApiConfig): DebugOpsThirdPartyAgentRequestBody {
        this['api_config'] = apiConfig;
        return this;
    }
    public set apiConfig(apiConfig: OpsThirdPartyAgentApiConfig  | undefined) {
        this['api_config'] = apiConfig;
    }
    public get apiConfig(): OpsThirdPartyAgentApiConfig | undefined {
        return this['api_config'];
    }
    public withAuthConfig(authConfig: OpsThirdPartyAgentAuthConfig): DebugOpsThirdPartyAgentRequestBody {
        this['auth_config'] = authConfig;
        return this;
    }
    public set authConfig(authConfig: OpsThirdPartyAgentAuthConfig  | undefined) {
        this['auth_config'] = authConfig;
    }
    public get authConfig(): OpsThirdPartyAgentAuthConfig | undefined {
        return this['auth_config'];
    }
    public withResponseConfig(responseConfig: OpsThirdPartyAgentResponseConfig): DebugOpsThirdPartyAgentRequestBody {
        this['response_config'] = responseConfig;
        return this;
    }
    public set responseConfig(responseConfig: OpsThirdPartyAgentResponseConfig  | undefined) {
        this['response_config'] = responseConfig;
    }
    public get responseConfig(): OpsThirdPartyAgentResponseConfig | undefined {
        return this['response_config'];
    }
    public withTimeout(timeout: number): DebugOpsThirdPartyAgentRequestBody {
        this['timeout'] = timeout;
        return this;
    }
    public withVariables(variables: { [key: string]: string; }): DebugOpsThirdPartyAgentRequestBody {
        this['variables'] = variables;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum DebugOpsThirdPartyAgentRequestBodyTypeEnum {
    THIRD_PARTY_AGENT = 'third_party_agent',
    AGENT_RUNTIME = 'agent_runtime'
}
