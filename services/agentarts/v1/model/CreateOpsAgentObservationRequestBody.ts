

export class CreateOpsAgentObservationRequestBody {
    private 'resource_id'?: string;
    private 'resource_name'?: string;
    private 'resource_type'?: CreateOpsAgentObservationRequestBodyResourceTypeEnum | string;
    public status?: CreateOpsAgentObservationRequestBodyStatusEnum | string;
    private 'create_by'?: string;
    private 'create_time'?: number;
    private 'update_by'?: string;
    private 'updated_time'?: number;
    public version?: string;
    public source?: CreateOpsAgentObservationRequestBodySourceEnum | string;
    private 'apm_app_id'?: string;
    private 'aom_prom_id'?: string;
    private 'apm_app_token'?: string;
    private 'aom_access_code'?: string;
    private 'lts_group_id'?: string;
    private 'lts_stream_id'?: string;
    private 'lts_label_name'?: string;
    public constructor(resourceName?: string) { 
        this['resource_name'] = resourceName;
    }
    public withResourceId(resourceId: string): CreateOpsAgentObservationRequestBody {
        this['resource_id'] = resourceId;
        return this;
    }
    public set resourceId(resourceId: string  | undefined) {
        this['resource_id'] = resourceId;
    }
    public get resourceId(): string | undefined {
        return this['resource_id'];
    }
    public withResourceName(resourceName: string): CreateOpsAgentObservationRequestBody {
        this['resource_name'] = resourceName;
        return this;
    }
    public set resourceName(resourceName: string  | undefined) {
        this['resource_name'] = resourceName;
    }
    public get resourceName(): string | undefined {
        return this['resource_name'];
    }
    public withResourceType(resourceType: CreateOpsAgentObservationRequestBodyResourceTypeEnum | string): CreateOpsAgentObservationRequestBody {
        this['resource_type'] = resourceType;
        return this;
    }
    public set resourceType(resourceType: CreateOpsAgentObservationRequestBodyResourceTypeEnum | string  | undefined) {
        this['resource_type'] = resourceType;
    }
    public get resourceType(): CreateOpsAgentObservationRequestBodyResourceTypeEnum | string | undefined {
        return this['resource_type'];
    }
    public withStatus(status: CreateOpsAgentObservationRequestBodyStatusEnum | string): CreateOpsAgentObservationRequestBody {
        this['status'] = status;
        return this;
    }
    public withCreateBy(createBy: string): CreateOpsAgentObservationRequestBody {
        this['create_by'] = createBy;
        return this;
    }
    public set createBy(createBy: string  | undefined) {
        this['create_by'] = createBy;
    }
    public get createBy(): string | undefined {
        return this['create_by'];
    }
    public withCreateTime(createTime: number): CreateOpsAgentObservationRequestBody {
        this['create_time'] = createTime;
        return this;
    }
    public set createTime(createTime: number  | undefined) {
        this['create_time'] = createTime;
    }
    public get createTime(): number | undefined {
        return this['create_time'];
    }
    public withUpdateBy(updateBy: string): CreateOpsAgentObservationRequestBody {
        this['update_by'] = updateBy;
        return this;
    }
    public set updateBy(updateBy: string  | undefined) {
        this['update_by'] = updateBy;
    }
    public get updateBy(): string | undefined {
        return this['update_by'];
    }
    public withUpdatedTime(updatedTime: number): CreateOpsAgentObservationRequestBody {
        this['updated_time'] = updatedTime;
        return this;
    }
    public set updatedTime(updatedTime: number  | undefined) {
        this['updated_time'] = updatedTime;
    }
    public get updatedTime(): number | undefined {
        return this['updated_time'];
    }
    public withVersion(version: string): CreateOpsAgentObservationRequestBody {
        this['version'] = version;
        return this;
    }
    public withSource(source: CreateOpsAgentObservationRequestBodySourceEnum | string): CreateOpsAgentObservationRequestBody {
        this['source'] = source;
        return this;
    }
    public withApmAppId(apmAppId: string): CreateOpsAgentObservationRequestBody {
        this['apm_app_id'] = apmAppId;
        return this;
    }
    public set apmAppId(apmAppId: string  | undefined) {
        this['apm_app_id'] = apmAppId;
    }
    public get apmAppId(): string | undefined {
        return this['apm_app_id'];
    }
    public withAomPromId(aomPromId: string): CreateOpsAgentObservationRequestBody {
        this['aom_prom_id'] = aomPromId;
        return this;
    }
    public set aomPromId(aomPromId: string  | undefined) {
        this['aom_prom_id'] = aomPromId;
    }
    public get aomPromId(): string | undefined {
        return this['aom_prom_id'];
    }
    public withApmAppToken(apmAppToken: string): CreateOpsAgentObservationRequestBody {
        this['apm_app_token'] = apmAppToken;
        return this;
    }
    public set apmAppToken(apmAppToken: string  | undefined) {
        this['apm_app_token'] = apmAppToken;
    }
    public get apmAppToken(): string | undefined {
        return this['apm_app_token'];
    }
    public withAomAccessCode(aomAccessCode: string): CreateOpsAgentObservationRequestBody {
        this['aom_access_code'] = aomAccessCode;
        return this;
    }
    public set aomAccessCode(aomAccessCode: string  | undefined) {
        this['aom_access_code'] = aomAccessCode;
    }
    public get aomAccessCode(): string | undefined {
        return this['aom_access_code'];
    }
    public withLtsGroupId(ltsGroupId: string): CreateOpsAgentObservationRequestBody {
        this['lts_group_id'] = ltsGroupId;
        return this;
    }
    public set ltsGroupId(ltsGroupId: string  | undefined) {
        this['lts_group_id'] = ltsGroupId;
    }
    public get ltsGroupId(): string | undefined {
        return this['lts_group_id'];
    }
    public withLtsStreamId(ltsStreamId: string): CreateOpsAgentObservationRequestBody {
        this['lts_stream_id'] = ltsStreamId;
        return this;
    }
    public set ltsStreamId(ltsStreamId: string  | undefined) {
        this['lts_stream_id'] = ltsStreamId;
    }
    public get ltsStreamId(): string | undefined {
        return this['lts_stream_id'];
    }
    public withLtsLabelName(ltsLabelName: string): CreateOpsAgentObservationRequestBody {
        this['lts_label_name'] = ltsLabelName;
        return this;
    }
    public set ltsLabelName(ltsLabelName: string  | undefined) {
        this['lts_label_name'] = ltsLabelName;
    }
    public get ltsLabelName(): string | undefined {
        return this['lts_label_name'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateOpsAgentObservationRequestBodyResourceTypeEnum {
    AGENT = 'agent',
    WORKFLOW = 'workflow',
    MULTIAGENTS = 'multiagents'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateOpsAgentObservationRequestBodyStatusEnum {
    PUBLISHED = 'published',
    DRAFT = 'draft'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateOpsAgentObservationRequestBodySourceEnum {
    STUDIO = 'studio',
    AGENTRUN = 'agentrun',
    API = 'api'
}
