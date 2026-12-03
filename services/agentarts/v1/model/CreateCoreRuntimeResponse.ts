import { CoreRunAgentRuntime } from './CoreRunAgentRuntime';
import { CoreRunRuntimeVersion } from './CoreRunRuntimeVersion';
import { CoreRunTagItemResp } from './CoreRunTagItemResp';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateCoreRuntimeResponse extends SdkResponse {
    public id?: string;
    public description?: string;
    public name?: string;
    private 'latest_version'?: string;
    private 'created_at'?: Date;
    private 'agent_gateway_id'?: string;
    private 'updated_at'?: Date;
    private 'workload_identity_urn'?: string;
    public tags?: Array<CoreRunTagItemResp>;
    public arch?: CreateCoreRuntimeResponseArchEnum | string;
    public status?: CreateCoreRuntimeResponseStatusEnum | string;
    private 'is_permission_check'?: boolean;
    private 'platform_version'?: CreateCoreRuntimeResponsePlatformVersionEnum | string;
    private 'enable_snapshot'?: boolean;
    private 'version_detail'?: CoreRunRuntimeVersion;
    public constructor() { 
        super();
    }
    public withId(id: string): CreateCoreRuntimeResponse {
        this['id'] = id;
        return this;
    }
    public withDescription(description: string): CreateCoreRuntimeResponse {
        this['description'] = description;
        return this;
    }
    public withName(name: string): CreateCoreRuntimeResponse {
        this['name'] = name;
        return this;
    }
    public withLatestVersion(latestVersion: string): CreateCoreRuntimeResponse {
        this['latest_version'] = latestVersion;
        return this;
    }
    public set latestVersion(latestVersion: string  | undefined) {
        this['latest_version'] = latestVersion;
    }
    public get latestVersion(): string | undefined {
        return this['latest_version'];
    }
    public withCreatedAt(createdAt: Date): CreateCoreRuntimeResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withAgentGatewayId(agentGatewayId: string): CreateCoreRuntimeResponse {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withUpdatedAt(updatedAt: Date): CreateCoreRuntimeResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withWorkloadIdentityUrn(workloadIdentityUrn: string): CreateCoreRuntimeResponse {
        this['workload_identity_urn'] = workloadIdentityUrn;
        return this;
    }
    public set workloadIdentityUrn(workloadIdentityUrn: string  | undefined) {
        this['workload_identity_urn'] = workloadIdentityUrn;
    }
    public get workloadIdentityUrn(): string | undefined {
        return this['workload_identity_urn'];
    }
    public withTags(tags: Array<CoreRunTagItemResp>): CreateCoreRuntimeResponse {
        this['tags'] = tags;
        return this;
    }
    public withArch(arch: CreateCoreRuntimeResponseArchEnum | string): CreateCoreRuntimeResponse {
        this['arch'] = arch;
        return this;
    }
    public withStatus(status: CreateCoreRuntimeResponseStatusEnum | string): CreateCoreRuntimeResponse {
        this['status'] = status;
        return this;
    }
    public withIsPermissionCheck(isPermissionCheck: boolean): CreateCoreRuntimeResponse {
        this['is_permission_check'] = isPermissionCheck;
        return this;
    }
    public set isPermissionCheck(isPermissionCheck: boolean  | undefined) {
        this['is_permission_check'] = isPermissionCheck;
    }
    public get isPermissionCheck(): boolean | undefined {
        return this['is_permission_check'];
    }
    public withPlatformVersion(platformVersion: CreateCoreRuntimeResponsePlatformVersionEnum | string): CreateCoreRuntimeResponse {
        this['platform_version'] = platformVersion;
        return this;
    }
    public set platformVersion(platformVersion: CreateCoreRuntimeResponsePlatformVersionEnum | string  | undefined) {
        this['platform_version'] = platformVersion;
    }
    public get platformVersion(): CreateCoreRuntimeResponsePlatformVersionEnum | string | undefined {
        return this['platform_version'];
    }
    public withEnableSnapshot(enableSnapshot: boolean): CreateCoreRuntimeResponse {
        this['enable_snapshot'] = enableSnapshot;
        return this;
    }
    public set enableSnapshot(enableSnapshot: boolean  | undefined) {
        this['enable_snapshot'] = enableSnapshot;
    }
    public get enableSnapshot(): boolean | undefined {
        return this['enable_snapshot'];
    }
    public withVersionDetail(versionDetail: CoreRunRuntimeVersion): CreateCoreRuntimeResponse {
        this['version_detail'] = versionDetail;
        return this;
    }
    public set versionDetail(versionDetail: CoreRunRuntimeVersion  | undefined) {
        this['version_detail'] = versionDetail;
    }
    public get versionDetail(): CoreRunRuntimeVersion | undefined {
        return this['version_detail'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateCoreRuntimeResponseArchEnum {
    ARM64 = 'arm64',
    X86_64 = 'x86_64'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateCoreRuntimeResponseStatusEnum {
    READY = 'READY',
    DELETING = 'DELETING'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateCoreRuntimeResponsePlatformVersionEnum {
    V1 = 'v1',
    V2 = 'v2'
}
