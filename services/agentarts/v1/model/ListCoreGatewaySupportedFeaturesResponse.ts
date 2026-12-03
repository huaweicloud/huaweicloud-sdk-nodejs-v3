
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListCoreGatewaySupportedFeaturesResponse extends SdkResponse {
    private 'supported_features'?: Array<ListCoreGatewaySupportedFeaturesResponseSupportedFeaturesEnum> | Array<string>;
    public size?: number;
    public total?: number;
    public constructor() { 
        super();
    }
    public withSupportedFeatures(supportedFeatures: Array<ListCoreGatewaySupportedFeaturesResponseSupportedFeaturesEnum> | Array<string>): ListCoreGatewaySupportedFeaturesResponse {
        this['supported_features'] = supportedFeatures;
        return this;
    }
    public set supportedFeatures(supportedFeatures: Array<ListCoreGatewaySupportedFeaturesResponseSupportedFeaturesEnum> | Array<string>  | undefined) {
        this['supported_features'] = supportedFeatures;
    }
    public get supportedFeatures(): Array<ListCoreGatewaySupportedFeaturesResponseSupportedFeaturesEnum> | Array<string> | undefined {
        return this['supported_features'];
    }
    public withSize(size: number): ListCoreGatewaySupportedFeaturesResponse {
        this['size'] = size;
        return this;
    }
    public withTotal(total: number): ListCoreGatewaySupportedFeaturesResponse {
        this['total'] = total;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ListCoreGatewaySupportedFeaturesResponseSupportedFeaturesEnum {
    INFERENCE_TARGET = 'inference_target',
    SESSION_MANAGEMENT = 'session_management',
    MCP_PROTOCOL_VERSIONS = 'mcp_protocol_versions',
    TARGETS_STATUS_MANAGEMENT = 'targets_status_management',
    SEMANTIC_SEARCH = 'semantic_search',
    DEBUG = 'debug',
    POLICY_ENGINE = 'policy_engine'
}
