
import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateOpsAgentObservationResponse extends SdkResponse {
    private 'resource_id'?: string;
    private 'resource_name'?: string;
    private 'resource_type'?: CreateOpsAgentObservationResponseResourceTypeEnum | string;
    public status?: CreateOpsAgentObservationResponseStatusEnum | string;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public version?: string;
    public source?: CreateOpsAgentObservationResponseSourceEnum | string;
    private 'apm_app_id'?: string;
    private 'aom_prom_id'?: string;
    private 'apm_app_token'?: string;
    private 'aom_access_code'?: string;
    private 'lts_group_id'?: string;
    private 'lts_stream_id'?: string;
    private 'lts_label_name'?: string;
    private 'apm_exporter_endpoint'?: string;
    private 'aom_exporter_endpoint'?: string;
    public constructor() { 
        super();
    }
    public withResourceId(resourceId: string): CreateOpsAgentObservationResponse {
        this['resource_id'] = resourceId;
        return this;
    }
    public set resourceId(resourceId: string  | undefined) {
        this['resource_id'] = resourceId;
    }
    public get resourceId(): string | undefined {
        return this['resource_id'];
    }
    public withResourceName(resourceName: string): CreateOpsAgentObservationResponse {
        this['resource_name'] = resourceName;
        return this;
    }
    public set resourceName(resourceName: string  | undefined) {
        this['resource_name'] = resourceName;
    }
    public get resourceName(): string | undefined {
        return this['resource_name'];
    }
    public withResourceType(resourceType: CreateOpsAgentObservationResponseResourceTypeEnum | string): CreateOpsAgentObservationResponse {
        this['resource_type'] = resourceType;
        return this;
    }
    public set resourceType(resourceType: CreateOpsAgentObservationResponseResourceTypeEnum | string  | undefined) {
        this['resource_type'] = resourceType;
    }
    public get resourceType(): CreateOpsAgentObservationResponseResourceTypeEnum | string | undefined {
        return this['resource_type'];
    }
    public withStatus(status: CreateOpsAgentObservationResponseStatusEnum | string): CreateOpsAgentObservationResponse {
        this['status'] = status;
        return this;
    }
    public withCreatedAt(createdAt: Date): CreateOpsAgentObservationResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CreateOpsAgentObservationResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withVersion(version: string): CreateOpsAgentObservationResponse {
        this['version'] = version;
        return this;
    }
    public withSource(source: CreateOpsAgentObservationResponseSourceEnum | string): CreateOpsAgentObservationResponse {
        this['source'] = source;
        return this;
    }
    public withApmAppId(apmAppId: string): CreateOpsAgentObservationResponse {
        this['apm_app_id'] = apmAppId;
        return this;
    }
    public set apmAppId(apmAppId: string  | undefined) {
        this['apm_app_id'] = apmAppId;
    }
    public get apmAppId(): string | undefined {
        return this['apm_app_id'];
    }
    public withAomPromId(aomPromId: string): CreateOpsAgentObservationResponse {
        this['aom_prom_id'] = aomPromId;
        return this;
    }
    public set aomPromId(aomPromId: string  | undefined) {
        this['aom_prom_id'] = aomPromId;
    }
    public get aomPromId(): string | undefined {
        return this['aom_prom_id'];
    }
    public withApmAppToken(apmAppToken: string): CreateOpsAgentObservationResponse {
        this['apm_app_token'] = apmAppToken;
        return this;
    }
    public set apmAppToken(apmAppToken: string  | undefined) {
        this['apm_app_token'] = apmAppToken;
    }
    public get apmAppToken(): string | undefined {
        return this['apm_app_token'];
    }
    public withAomAccessCode(aomAccessCode: string): CreateOpsAgentObservationResponse {
        this['aom_access_code'] = aomAccessCode;
        return this;
    }
    public set aomAccessCode(aomAccessCode: string  | undefined) {
        this['aom_access_code'] = aomAccessCode;
    }
    public get aomAccessCode(): string | undefined {
        return this['aom_access_code'];
    }
    public withLtsGroupId(ltsGroupId: string): CreateOpsAgentObservationResponse {
        this['lts_group_id'] = ltsGroupId;
        return this;
    }
    public set ltsGroupId(ltsGroupId: string  | undefined) {
        this['lts_group_id'] = ltsGroupId;
    }
    public get ltsGroupId(): string | undefined {
        return this['lts_group_id'];
    }
    public withLtsStreamId(ltsStreamId: string): CreateOpsAgentObservationResponse {
        this['lts_stream_id'] = ltsStreamId;
        return this;
    }
    public set ltsStreamId(ltsStreamId: string  | undefined) {
        this['lts_stream_id'] = ltsStreamId;
    }
    public get ltsStreamId(): string | undefined {
        return this['lts_stream_id'];
    }
    public withLtsLabelName(ltsLabelName: string): CreateOpsAgentObservationResponse {
        this['lts_label_name'] = ltsLabelName;
        return this;
    }
    public set ltsLabelName(ltsLabelName: string  | undefined) {
        this['lts_label_name'] = ltsLabelName;
    }
    public get ltsLabelName(): string | undefined {
        return this['lts_label_name'];
    }
    public withApmExporterEndpoint(apmExporterEndpoint: string): CreateOpsAgentObservationResponse {
        this['apm_exporter_endpoint'] = apmExporterEndpoint;
        return this;
    }
    public set apmExporterEndpoint(apmExporterEndpoint: string  | undefined) {
        this['apm_exporter_endpoint'] = apmExporterEndpoint;
    }
    public get apmExporterEndpoint(): string | undefined {
        return this['apm_exporter_endpoint'];
    }
    public withAomExporterEndpoint(aomExporterEndpoint: string): CreateOpsAgentObservationResponse {
        this['aom_exporter_endpoint'] = aomExporterEndpoint;
        return this;
    }
    public set aomExporterEndpoint(aomExporterEndpoint: string  | undefined) {
        this['aom_exporter_endpoint'] = aomExporterEndpoint;
    }
    public get aomExporterEndpoint(): string | undefined {
        return this['aom_exporter_endpoint'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateOpsAgentObservationResponseResourceTypeEnum {
    AGENT = 'agent',
    WORKFLOW = 'workflow',
    MULTIAGENTS = 'multiagents'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateOpsAgentObservationResponseStatusEnum {
    PUBLISHED = 'published',
    DRAFT = 'draft'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateOpsAgentObservationResponseSourceEnum {
    STUDIO = 'studio',
    AGENTRUN = 'agentrun',
    API = 'api'
}
