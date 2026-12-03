import { OpsThirdPartyAgentApiConfig } from './OpsThirdPartyAgentApiConfig';
import { OpsThirdPartyAgentAuthConfig } from './OpsThirdPartyAgentAuthConfig';
import { OpsThirdPartyAgentResponseConfig } from './OpsThirdPartyAgentResponseConfig';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowOpsThirdPartyAgentResponse extends SdkResponse {
    private 'agent_id'?: string;
    private 'agent_name'?: string;
    public description?: string;
    public type?: ShowOpsThirdPartyAgentResponseTypeEnum | string;
    private 'agent_type'?: ShowOpsThirdPartyAgentResponseAgentTypeEnum | string;
    private 'api_config'?: OpsThirdPartyAgentApiConfig;
    private 'auth_config'?: OpsThirdPartyAgentAuthConfig;
    private 'response_config'?: OpsThirdPartyAgentResponseConfig;
    public timeout?: number;
    private 'debug_status'?: ShowOpsThirdPartyAgentResponseDebugStatusEnum | string;
    private 'last_debug_time'?: string;
    private 'last_debug_error'?: string;
    private 'create_time'?: string;
    public source?: string;
    public name?: string;
    private 'total_token'?: number;
    private 'avg_request_count'?: number;
    private 'avg_duration_time'?: number;
    private 'avg_fail_count'?: number;
    private 'apm_app_id'?: string;
    private 'aom_prom_id'?: string;
    private 'lts_group_id'?: string;
    private 'lts_stream_id'?: string;
    private 'lts_label_name'?: string;
    private 'apm_exporter_endpoint'?: string;
    private 'aom_exporter_endpoint'?: string;
    private 'lts_exporter_endpoint'?: string;
    public constructor() { 
        super();
    }
    public withAgentId(agentId: string): ShowOpsThirdPartyAgentResponse {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withAgentName(agentName: string): ShowOpsThirdPartyAgentResponse {
        this['agent_name'] = agentName;
        return this;
    }
    public set agentName(agentName: string  | undefined) {
        this['agent_name'] = agentName;
    }
    public get agentName(): string | undefined {
        return this['agent_name'];
    }
    public withDescription(description: string): ShowOpsThirdPartyAgentResponse {
        this['description'] = description;
        return this;
    }
    public withType(type: ShowOpsThirdPartyAgentResponseTypeEnum | string): ShowOpsThirdPartyAgentResponse {
        this['type'] = type;
        return this;
    }
    public withAgentType(agentType: ShowOpsThirdPartyAgentResponseAgentTypeEnum | string): ShowOpsThirdPartyAgentResponse {
        this['agent_type'] = agentType;
        return this;
    }
    public set agentType(agentType: ShowOpsThirdPartyAgentResponseAgentTypeEnum | string  | undefined) {
        this['agent_type'] = agentType;
    }
    public get agentType(): ShowOpsThirdPartyAgentResponseAgentTypeEnum | string | undefined {
        return this['agent_type'];
    }
    public withApiConfig(apiConfig: OpsThirdPartyAgentApiConfig): ShowOpsThirdPartyAgentResponse {
        this['api_config'] = apiConfig;
        return this;
    }
    public set apiConfig(apiConfig: OpsThirdPartyAgentApiConfig  | undefined) {
        this['api_config'] = apiConfig;
    }
    public get apiConfig(): OpsThirdPartyAgentApiConfig | undefined {
        return this['api_config'];
    }
    public withAuthConfig(authConfig: OpsThirdPartyAgentAuthConfig): ShowOpsThirdPartyAgentResponse {
        this['auth_config'] = authConfig;
        return this;
    }
    public set authConfig(authConfig: OpsThirdPartyAgentAuthConfig  | undefined) {
        this['auth_config'] = authConfig;
    }
    public get authConfig(): OpsThirdPartyAgentAuthConfig | undefined {
        return this['auth_config'];
    }
    public withResponseConfig(responseConfig: OpsThirdPartyAgentResponseConfig): ShowOpsThirdPartyAgentResponse {
        this['response_config'] = responseConfig;
        return this;
    }
    public set responseConfig(responseConfig: OpsThirdPartyAgentResponseConfig  | undefined) {
        this['response_config'] = responseConfig;
    }
    public get responseConfig(): OpsThirdPartyAgentResponseConfig | undefined {
        return this['response_config'];
    }
    public withTimeout(timeout: number): ShowOpsThirdPartyAgentResponse {
        this['timeout'] = timeout;
        return this;
    }
    public withDebugStatus(debugStatus: ShowOpsThirdPartyAgentResponseDebugStatusEnum | string): ShowOpsThirdPartyAgentResponse {
        this['debug_status'] = debugStatus;
        return this;
    }
    public set debugStatus(debugStatus: ShowOpsThirdPartyAgentResponseDebugStatusEnum | string  | undefined) {
        this['debug_status'] = debugStatus;
    }
    public get debugStatus(): ShowOpsThirdPartyAgentResponseDebugStatusEnum | string | undefined {
        return this['debug_status'];
    }
    public withLastDebugTime(lastDebugTime: string): ShowOpsThirdPartyAgentResponse {
        this['last_debug_time'] = lastDebugTime;
        return this;
    }
    public set lastDebugTime(lastDebugTime: string  | undefined) {
        this['last_debug_time'] = lastDebugTime;
    }
    public get lastDebugTime(): string | undefined {
        return this['last_debug_time'];
    }
    public withLastDebugError(lastDebugError: string): ShowOpsThirdPartyAgentResponse {
        this['last_debug_error'] = lastDebugError;
        return this;
    }
    public set lastDebugError(lastDebugError: string  | undefined) {
        this['last_debug_error'] = lastDebugError;
    }
    public get lastDebugError(): string | undefined {
        return this['last_debug_error'];
    }
    public withCreateTime(createTime: string): ShowOpsThirdPartyAgentResponse {
        this['create_time'] = createTime;
        return this;
    }
    public set createTime(createTime: string  | undefined) {
        this['create_time'] = createTime;
    }
    public get createTime(): string | undefined {
        return this['create_time'];
    }
    public withSource(source: string): ShowOpsThirdPartyAgentResponse {
        this['source'] = source;
        return this;
    }
    public withName(name: string): ShowOpsThirdPartyAgentResponse {
        this['name'] = name;
        return this;
    }
    public withTotalToken(totalToken: number): ShowOpsThirdPartyAgentResponse {
        this['total_token'] = totalToken;
        return this;
    }
    public set totalToken(totalToken: number  | undefined) {
        this['total_token'] = totalToken;
    }
    public get totalToken(): number | undefined {
        return this['total_token'];
    }
    public withAvgRequestCount(avgRequestCount: number): ShowOpsThirdPartyAgentResponse {
        this['avg_request_count'] = avgRequestCount;
        return this;
    }
    public set avgRequestCount(avgRequestCount: number  | undefined) {
        this['avg_request_count'] = avgRequestCount;
    }
    public get avgRequestCount(): number | undefined {
        return this['avg_request_count'];
    }
    public withAvgDurationTime(avgDurationTime: number): ShowOpsThirdPartyAgentResponse {
        this['avg_duration_time'] = avgDurationTime;
        return this;
    }
    public set avgDurationTime(avgDurationTime: number  | undefined) {
        this['avg_duration_time'] = avgDurationTime;
    }
    public get avgDurationTime(): number | undefined {
        return this['avg_duration_time'];
    }
    public withAvgFailCount(avgFailCount: number): ShowOpsThirdPartyAgentResponse {
        this['avg_fail_count'] = avgFailCount;
        return this;
    }
    public set avgFailCount(avgFailCount: number  | undefined) {
        this['avg_fail_count'] = avgFailCount;
    }
    public get avgFailCount(): number | undefined {
        return this['avg_fail_count'];
    }
    public withApmAppId(apmAppId: string): ShowOpsThirdPartyAgentResponse {
        this['apm_app_id'] = apmAppId;
        return this;
    }
    public set apmAppId(apmAppId: string  | undefined) {
        this['apm_app_id'] = apmAppId;
    }
    public get apmAppId(): string | undefined {
        return this['apm_app_id'];
    }
    public withAomPromId(aomPromId: string): ShowOpsThirdPartyAgentResponse {
        this['aom_prom_id'] = aomPromId;
        return this;
    }
    public set aomPromId(aomPromId: string  | undefined) {
        this['aom_prom_id'] = aomPromId;
    }
    public get aomPromId(): string | undefined {
        return this['aom_prom_id'];
    }
    public withLtsGroupId(ltsGroupId: string): ShowOpsThirdPartyAgentResponse {
        this['lts_group_id'] = ltsGroupId;
        return this;
    }
    public set ltsGroupId(ltsGroupId: string  | undefined) {
        this['lts_group_id'] = ltsGroupId;
    }
    public get ltsGroupId(): string | undefined {
        return this['lts_group_id'];
    }
    public withLtsStreamId(ltsStreamId: string): ShowOpsThirdPartyAgentResponse {
        this['lts_stream_id'] = ltsStreamId;
        return this;
    }
    public set ltsStreamId(ltsStreamId: string  | undefined) {
        this['lts_stream_id'] = ltsStreamId;
    }
    public get ltsStreamId(): string | undefined {
        return this['lts_stream_id'];
    }
    public withLtsLabelName(ltsLabelName: string): ShowOpsThirdPartyAgentResponse {
        this['lts_label_name'] = ltsLabelName;
        return this;
    }
    public set ltsLabelName(ltsLabelName: string  | undefined) {
        this['lts_label_name'] = ltsLabelName;
    }
    public get ltsLabelName(): string | undefined {
        return this['lts_label_name'];
    }
    public withApmExporterEndpoint(apmExporterEndpoint: string): ShowOpsThirdPartyAgentResponse {
        this['apm_exporter_endpoint'] = apmExporterEndpoint;
        return this;
    }
    public set apmExporterEndpoint(apmExporterEndpoint: string  | undefined) {
        this['apm_exporter_endpoint'] = apmExporterEndpoint;
    }
    public get apmExporterEndpoint(): string | undefined {
        return this['apm_exporter_endpoint'];
    }
    public withAomExporterEndpoint(aomExporterEndpoint: string): ShowOpsThirdPartyAgentResponse {
        this['aom_exporter_endpoint'] = aomExporterEndpoint;
        return this;
    }
    public set aomExporterEndpoint(aomExporterEndpoint: string  | undefined) {
        this['aom_exporter_endpoint'] = aomExporterEndpoint;
    }
    public get aomExporterEndpoint(): string | undefined {
        return this['aom_exporter_endpoint'];
    }
    public withLtsExporterEndpoint(ltsExporterEndpoint: string): ShowOpsThirdPartyAgentResponse {
        this['lts_exporter_endpoint'] = ltsExporterEndpoint;
        return this;
    }
    public set ltsExporterEndpoint(ltsExporterEndpoint: string  | undefined) {
        this['lts_exporter_endpoint'] = ltsExporterEndpoint;
    }
    public get ltsExporterEndpoint(): string | undefined {
        return this['lts_exporter_endpoint'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowOpsThirdPartyAgentResponseTypeEnum {
    THIRD_PARTY_AGENT = 'third_party_agent',
    AGENT_RUNTIME = 'agent_runtime'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowOpsThirdPartyAgentResponseAgentTypeEnum {
    WORKFLOW = 'workflow',
    AGENT = 'agent',
    MULTIAGENTS = 'multiagents'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowOpsThirdPartyAgentResponseDebugStatusEnum {
    NOT_DEBUGGED = 'NOT_DEBUGGED',
    SUCCESS = 'SUCCESS',
    FAILED = 'FAILED'
}
