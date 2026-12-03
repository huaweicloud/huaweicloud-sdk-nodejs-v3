

export class AgentInfo {
    public source?: string;
    private 'agent_id'?: string;
    public name?: string;
    private 'agent_type'?: string;
    private 'create_time'?: number;
    private 'total_token'?: number;
    private 'avg_request_count'?: number;
    private 'avg_duration_time'?: number;
    private 'avg_fail_count'?: number;
    private 'apm_app_id'?: string;
    private 'aom_prom_id'?: string;
    private 'apm_app_token'?: string;
    private 'aom_access_code'?: string;
    private 'lts_group_id'?: string;
    private 'lts_stream_id'?: string;
    private 'lts_label_name'?: string;
    private 'apm_exporter_endpoint'?: string;
    private 'aom_exporter_endpoint'?: string;
    public deleted?: number;
    public constructor() { 
    }
    public withSource(source: string): AgentInfo {
        this['source'] = source;
        return this;
    }
    public withAgentId(agentId: string): AgentInfo {
        this['agent_id'] = agentId;
        return this;
    }
    public set agentId(agentId: string  | undefined) {
        this['agent_id'] = agentId;
    }
    public get agentId(): string | undefined {
        return this['agent_id'];
    }
    public withName(name: string): AgentInfo {
        this['name'] = name;
        return this;
    }
    public withAgentType(agentType: string): AgentInfo {
        this['agent_type'] = agentType;
        return this;
    }
    public set agentType(agentType: string  | undefined) {
        this['agent_type'] = agentType;
    }
    public get agentType(): string | undefined {
        return this['agent_type'];
    }
    public withCreateTime(createTime: number): AgentInfo {
        this['create_time'] = createTime;
        return this;
    }
    public set createTime(createTime: number  | undefined) {
        this['create_time'] = createTime;
    }
    public get createTime(): number | undefined {
        return this['create_time'];
    }
    public withTotalToken(totalToken: number): AgentInfo {
        this['total_token'] = totalToken;
        return this;
    }
    public set totalToken(totalToken: number  | undefined) {
        this['total_token'] = totalToken;
    }
    public get totalToken(): number | undefined {
        return this['total_token'];
    }
    public withAvgRequestCount(avgRequestCount: number): AgentInfo {
        this['avg_request_count'] = avgRequestCount;
        return this;
    }
    public set avgRequestCount(avgRequestCount: number  | undefined) {
        this['avg_request_count'] = avgRequestCount;
    }
    public get avgRequestCount(): number | undefined {
        return this['avg_request_count'];
    }
    public withAvgDurationTime(avgDurationTime: number): AgentInfo {
        this['avg_duration_time'] = avgDurationTime;
        return this;
    }
    public set avgDurationTime(avgDurationTime: number  | undefined) {
        this['avg_duration_time'] = avgDurationTime;
    }
    public get avgDurationTime(): number | undefined {
        return this['avg_duration_time'];
    }
    public withAvgFailCount(avgFailCount: number): AgentInfo {
        this['avg_fail_count'] = avgFailCount;
        return this;
    }
    public set avgFailCount(avgFailCount: number  | undefined) {
        this['avg_fail_count'] = avgFailCount;
    }
    public get avgFailCount(): number | undefined {
        return this['avg_fail_count'];
    }
    public withApmAppId(apmAppId: string): AgentInfo {
        this['apm_app_id'] = apmAppId;
        return this;
    }
    public set apmAppId(apmAppId: string  | undefined) {
        this['apm_app_id'] = apmAppId;
    }
    public get apmAppId(): string | undefined {
        return this['apm_app_id'];
    }
    public withAomPromId(aomPromId: string): AgentInfo {
        this['aom_prom_id'] = aomPromId;
        return this;
    }
    public set aomPromId(aomPromId: string  | undefined) {
        this['aom_prom_id'] = aomPromId;
    }
    public get aomPromId(): string | undefined {
        return this['aom_prom_id'];
    }
    public withApmAppToken(apmAppToken: string): AgentInfo {
        this['apm_app_token'] = apmAppToken;
        return this;
    }
    public set apmAppToken(apmAppToken: string  | undefined) {
        this['apm_app_token'] = apmAppToken;
    }
    public get apmAppToken(): string | undefined {
        return this['apm_app_token'];
    }
    public withAomAccessCode(aomAccessCode: string): AgentInfo {
        this['aom_access_code'] = aomAccessCode;
        return this;
    }
    public set aomAccessCode(aomAccessCode: string  | undefined) {
        this['aom_access_code'] = aomAccessCode;
    }
    public get aomAccessCode(): string | undefined {
        return this['aom_access_code'];
    }
    public withLtsGroupId(ltsGroupId: string): AgentInfo {
        this['lts_group_id'] = ltsGroupId;
        return this;
    }
    public set ltsGroupId(ltsGroupId: string  | undefined) {
        this['lts_group_id'] = ltsGroupId;
    }
    public get ltsGroupId(): string | undefined {
        return this['lts_group_id'];
    }
    public withLtsStreamId(ltsStreamId: string): AgentInfo {
        this['lts_stream_id'] = ltsStreamId;
        return this;
    }
    public set ltsStreamId(ltsStreamId: string  | undefined) {
        this['lts_stream_id'] = ltsStreamId;
    }
    public get ltsStreamId(): string | undefined {
        return this['lts_stream_id'];
    }
    public withLtsLabelName(ltsLabelName: string): AgentInfo {
        this['lts_label_name'] = ltsLabelName;
        return this;
    }
    public set ltsLabelName(ltsLabelName: string  | undefined) {
        this['lts_label_name'] = ltsLabelName;
    }
    public get ltsLabelName(): string | undefined {
        return this['lts_label_name'];
    }
    public withApmExporterEndpoint(apmExporterEndpoint: string): AgentInfo {
        this['apm_exporter_endpoint'] = apmExporterEndpoint;
        return this;
    }
    public set apmExporterEndpoint(apmExporterEndpoint: string  | undefined) {
        this['apm_exporter_endpoint'] = apmExporterEndpoint;
    }
    public get apmExporterEndpoint(): string | undefined {
        return this['apm_exporter_endpoint'];
    }
    public withAomExporterEndpoint(aomExporterEndpoint: string): AgentInfo {
        this['aom_exporter_endpoint'] = aomExporterEndpoint;
        return this;
    }
    public set aomExporterEndpoint(aomExporterEndpoint: string  | undefined) {
        this['aom_exporter_endpoint'] = aomExporterEndpoint;
    }
    public get aomExporterEndpoint(): string | undefined {
        return this['aom_exporter_endpoint'];
    }
    public withDeleted(deleted: number): AgentInfo {
        this['deleted'] = deleted;
        return this;
    }
}