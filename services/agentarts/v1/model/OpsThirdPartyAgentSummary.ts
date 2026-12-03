import { OpsThirdPartyAgentApiConfig } from './OpsThirdPartyAgentApiConfig';
import { OpsThirdPartyAgentResponseConfig } from './OpsThirdPartyAgentResponseConfig';


export class OpsThirdPartyAgentSummary {
    private 'agent_id'?: string;
    private 'agent_name'?: string;
    public type?: OpsThirdPartyAgentSummaryTypeEnum | string;
    private 'agent_type'?: OpsThirdPartyAgentSummaryAgentTypeEnum | string;
    private 'debug_status'?: OpsThirdPartyAgentSummaryDebugStatusEnum | string;
    public deleted?: number;
    private 'create_time'?: string;
    public source?: string;
    public name?: string;
    public description?: string;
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
    private 'api_config'?: OpsThirdPartyAgentApiConfig;
    private 'response_config'?: OpsThirdPartyAgentResponseConfig;
    public timeout?: number;
    public constructor() { 
    }
    public withAgentId(agentId: string): OpsThirdPartyAgentSummary {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withAgentName(agentName: string): OpsThirdPartyAgentSummary {
        this['agent_name'] = agentName;
        return this;
    }
    public set agentName(agentName: string  | undefined) {
        this['agent_name'] = agentName;
    }
    public get agentName(): string | undefined {
        return this['agent_name'];
    }
    public withType(type: OpsThirdPartyAgentSummaryTypeEnum | string): OpsThirdPartyAgentSummary {
        this['type'] = type;
        return this;
    }
    public withAgentType(agentType: OpsThirdPartyAgentSummaryAgentTypeEnum | string): OpsThirdPartyAgentSummary {
        this['agent_type'] = agentType;
        return this;
    }
    public set agentType(agentType: OpsThirdPartyAgentSummaryAgentTypeEnum | string  | undefined) {
        this['agent_type'] = agentType;
    }
    public get agentType(): OpsThirdPartyAgentSummaryAgentTypeEnum | string | undefined {
        return this['agent_type'];
    }
    public withDebugStatus(debugStatus: OpsThirdPartyAgentSummaryDebugStatusEnum | string): OpsThirdPartyAgentSummary {
        this['debug_status'] = debugStatus;
        return this;
    }
    public set debugStatus(debugStatus: OpsThirdPartyAgentSummaryDebugStatusEnum | string  | undefined) {
        this['debug_status'] = debugStatus;
    }
    public get debugStatus(): OpsThirdPartyAgentSummaryDebugStatusEnum | string | undefined {
        return this['debug_status'];
    }
    public withDeleted(deleted: number): OpsThirdPartyAgentSummary {
        this['deleted'] = deleted;
        return this;
    }
    public withCreateTime(createTime: string): OpsThirdPartyAgentSummary {
        this['create_time'] = createTime;
        return this;
    }
    public set createTime(createTime: string  | undefined) {
        this['create_time'] = createTime;
    }
    public get createTime(): string | undefined {
        return this['create_time'];
    }
    public withSource(source: string): OpsThirdPartyAgentSummary {
        this['source'] = source;
        return this;
    }
    public withName(name: string): OpsThirdPartyAgentSummary {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): OpsThirdPartyAgentSummary {
        this['description'] = description;
        return this;
    }
    public withTotalToken(totalToken: number): OpsThirdPartyAgentSummary {
        this['total_token'] = totalToken;
        return this;
    }
    public set totalToken(totalToken: number  | undefined) {
        this['total_token'] = totalToken;
    }
    public get totalToken(): number | undefined {
        return this['total_token'];
    }
    public withAvgRequestCount(avgRequestCount: number): OpsThirdPartyAgentSummary {
        this['avg_request_count'] = avgRequestCount;
        return this;
    }
    public set avgRequestCount(avgRequestCount: number  | undefined) {
        this['avg_request_count'] = avgRequestCount;
    }
    public get avgRequestCount(): number | undefined {
        return this['avg_request_count'];
    }
    public withAvgDurationTime(avgDurationTime: number): OpsThirdPartyAgentSummary {
        this['avg_duration_time'] = avgDurationTime;
        return this;
    }
    public set avgDurationTime(avgDurationTime: number  | undefined) {
        this['avg_duration_time'] = avgDurationTime;
    }
    public get avgDurationTime(): number | undefined {
        return this['avg_duration_time'];
    }
    public withAvgFailCount(avgFailCount: number): OpsThirdPartyAgentSummary {
        this['avg_fail_count'] = avgFailCount;
        return this;
    }
    public set avgFailCount(avgFailCount: number  | undefined) {
        this['avg_fail_count'] = avgFailCount;
    }
    public get avgFailCount(): number | undefined {
        return this['avg_fail_count'];
    }
    public withApmAppId(apmAppId: string): OpsThirdPartyAgentSummary {
        this['apm_app_id'] = apmAppId;
        return this;
    }
    public set apmAppId(apmAppId: string  | undefined) {
        this['apm_app_id'] = apmAppId;
    }
    public get apmAppId(): string | undefined {
        return this['apm_app_id'];
    }
    public withAomPromId(aomPromId: string): OpsThirdPartyAgentSummary {
        this['aom_prom_id'] = aomPromId;
        return this;
    }
    public set aomPromId(aomPromId: string  | undefined) {
        this['aom_prom_id'] = aomPromId;
    }
    public get aomPromId(): string | undefined {
        return this['aom_prom_id'];
    }
    public withLtsGroupId(ltsGroupId: string): OpsThirdPartyAgentSummary {
        this['lts_group_id'] = ltsGroupId;
        return this;
    }
    public set ltsGroupId(ltsGroupId: string  | undefined) {
        this['lts_group_id'] = ltsGroupId;
    }
    public get ltsGroupId(): string | undefined {
        return this['lts_group_id'];
    }
    public withLtsStreamId(ltsStreamId: string): OpsThirdPartyAgentSummary {
        this['lts_stream_id'] = ltsStreamId;
        return this;
    }
    public set ltsStreamId(ltsStreamId: string  | undefined) {
        this['lts_stream_id'] = ltsStreamId;
    }
    public get ltsStreamId(): string | undefined {
        return this['lts_stream_id'];
    }
    public withLtsLabelName(ltsLabelName: string): OpsThirdPartyAgentSummary {
        this['lts_label_name'] = ltsLabelName;
        return this;
    }
    public set ltsLabelName(ltsLabelName: string  | undefined) {
        this['lts_label_name'] = ltsLabelName;
    }
    public get ltsLabelName(): string | undefined {
        return this['lts_label_name'];
    }
    public withApmExporterEndpoint(apmExporterEndpoint: string): OpsThirdPartyAgentSummary {
        this['apm_exporter_endpoint'] = apmExporterEndpoint;
        return this;
    }
    public set apmExporterEndpoint(apmExporterEndpoint: string  | undefined) {
        this['apm_exporter_endpoint'] = apmExporterEndpoint;
    }
    public get apmExporterEndpoint(): string | undefined {
        return this['apm_exporter_endpoint'];
    }
    public withAomExporterEndpoint(aomExporterEndpoint: string): OpsThirdPartyAgentSummary {
        this['aom_exporter_endpoint'] = aomExporterEndpoint;
        return this;
    }
    public set aomExporterEndpoint(aomExporterEndpoint: string  | undefined) {
        this['aom_exporter_endpoint'] = aomExporterEndpoint;
    }
    public get aomExporterEndpoint(): string | undefined {
        return this['aom_exporter_endpoint'];
    }
    public withLtsExporterEndpoint(ltsExporterEndpoint: string): OpsThirdPartyAgentSummary {
        this['lts_exporter_endpoint'] = ltsExporterEndpoint;
        return this;
    }
    public set ltsExporterEndpoint(ltsExporterEndpoint: string  | undefined) {
        this['lts_exporter_endpoint'] = ltsExporterEndpoint;
    }
    public get ltsExporterEndpoint(): string | undefined {
        return this['lts_exporter_endpoint'];
    }
    public withApiConfig(apiConfig: OpsThirdPartyAgentApiConfig): OpsThirdPartyAgentSummary {
        this['api_config'] = apiConfig;
        return this;
    }
    public set apiConfig(apiConfig: OpsThirdPartyAgentApiConfig  | undefined) {
        this['api_config'] = apiConfig;
    }
    public get apiConfig(): OpsThirdPartyAgentApiConfig | undefined {
        return this['api_config'];
    }
    public withResponseConfig(responseConfig: OpsThirdPartyAgentResponseConfig): OpsThirdPartyAgentSummary {
        this['response_config'] = responseConfig;
        return this;
    }
    public set responseConfig(responseConfig: OpsThirdPartyAgentResponseConfig  | undefined) {
        this['response_config'] = responseConfig;
    }
    public get responseConfig(): OpsThirdPartyAgentResponseConfig | undefined {
        return this['response_config'];
    }
    public withTimeout(timeout: number): OpsThirdPartyAgentSummary {
        this['timeout'] = timeout;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum OpsThirdPartyAgentSummaryTypeEnum {
    THIRD_PARTY_AGENT = 'third_party_agent',
    AGENT_RUNTIME = 'agent_runtime'
}
/**
    * @export
    * @enum {string}
    */
export enum OpsThirdPartyAgentSummaryAgentTypeEnum {
    WORKFLOW = 'workflow',
    AGENT = 'agent',
    MULTIAGENTS = 'multiagents'
}
/**
    * @export
    * @enum {string}
    */
export enum OpsThirdPartyAgentSummaryDebugStatusEnum {
    NOT_DEBUGGED = 'NOT_DEBUGGED',
    SUCCESS = 'SUCCESS',
    FAILED = 'FAILED'
}
