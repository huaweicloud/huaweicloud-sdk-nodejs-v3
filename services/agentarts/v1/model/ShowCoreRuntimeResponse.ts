import { CoreRunAgentRuntime } from './CoreRunAgentRuntime';
import { CoreRunRuntimeVersion } from './CoreRunRuntimeVersion';
import { CoreRunTagItemResp } from './CoreRunTagItemResp';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCoreRuntimeResponse extends SdkResponse {
    public id?: string;
    public description?: string;
    public name?: string;
    private 'latest_version'?: string;
    private 'created_at'?: Date;
    private 'agent_gateway_id'?: string;
    private 'updated_at'?: Date;
    private 'workload_identity_urn'?: string;
    public tags?: Array<CoreRunTagItemResp>;
    public arch?: ShowCoreRuntimeResponseArchEnum | string;
    public status?: ShowCoreRuntimeResponseStatusEnum | string;
    private 'is_permission_check'?: boolean;
    private 'platform_version'?: ShowCoreRuntimeResponsePlatformVersionEnum | string;
    private 'enable_snapshot'?: boolean;
    private 'version_detail'?: CoreRunRuntimeVersion;
    public constructor() { 
        super();
    }
    public withId(id: string): ShowCoreRuntimeResponse {
        this['id'] = id;
        return this;
    }
    public withDescription(description: string): ShowCoreRuntimeResponse {
        this['description'] = description;
        return this;
    }
    public withName(name: string): ShowCoreRuntimeResponse {
        this['name'] = name;
        return this;
    }
    public withLatestVersion(latestVersion: string): ShowCoreRuntimeResponse {
        this['latest_version'] = latestVersion;
        return this;
    }
    public set latestVersion(latestVersion: string  | undefined) {
        this['latest_version'] = latestVersion;
    }
    public get latestVersion(): string | undefined {
        return this['latest_version'];
    }
    public withCreatedAt(createdAt: Date): ShowCoreRuntimeResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withAgentGatewayId(agentGatewayId: string): ShowCoreRuntimeResponse {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withUpdatedAt(updatedAt: Date): ShowCoreRuntimeResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withWorkloadIdentityUrn(workloadIdentityUrn: string): ShowCoreRuntimeResponse {
        this['workload_identity_urn'] = workloadIdentityUrn;
        return this;
    }
    public set workloadIdentityUrn(workloadIdentityUrn: string  | undefined) {
        this['workload_identity_urn'] = workloadIdentityUrn;
    }
    public get workloadIdentityUrn(): string | undefined {
        return this['workload_identity_urn'];
    }
    public withTags(tags: Array<CoreRunTagItemResp>): ShowCoreRuntimeResponse {
        this['tags'] = tags;
        return this;
    }
    public withArch(arch: ShowCoreRuntimeResponseArchEnum | string): ShowCoreRuntimeResponse {
        this['arch'] = arch;
        return this;
    }
    public withStatus(status: ShowCoreRuntimeResponseStatusEnum | string): ShowCoreRuntimeResponse {
        this['status'] = status;
        return this;
    }
    public withIsPermissionCheck(isPermissionCheck: boolean): ShowCoreRuntimeResponse {
        this['is_permission_check'] = isPermissionCheck;
        return this;
    }
    public set isPermissionCheck(isPermissionCheck: boolean  | undefined) {
        this['is_permission_check'] = isPermissionCheck;
    }
    public get isPermissionCheck(): boolean | undefined {
        return this['is_permission_check'];
    }
    public withPlatformVersion(platformVersion: ShowCoreRuntimeResponsePlatformVersionEnum | string): ShowCoreRuntimeResponse {
        this['platform_version'] = platformVersion;
        return this;
    }
    public set platformVersion(platformVersion: ShowCoreRuntimeResponsePlatformVersionEnum | string  | undefined) {
        this['platform_version'] = platformVersion;
    }
    public get platformVersion(): ShowCoreRuntimeResponsePlatformVersionEnum | string | undefined {
        return this['platform_version'];
    }
    public withEnableSnapshot(enableSnapshot: boolean): ShowCoreRuntimeResponse {
        this['enable_snapshot'] = enableSnapshot;
        return this;
    }
    public set enableSnapshot(enableSnapshot: boolean  | undefined) {
        this['enable_snapshot'] = enableSnapshot;
    }
    public get enableSnapshot(): boolean | undefined {
        return this['enable_snapshot'];
    }
    public withVersionDetail(versionDetail: CoreRunRuntimeVersion): ShowCoreRuntimeResponse {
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
export enum ShowCoreRuntimeResponseArchEnum {
    ARM64 = 'arm64',
    X86_64 = 'x86_64'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowCoreRuntimeResponseStatusEnum {
    READY = 'READY',
    DELETING = 'DELETING'
}
/**
    * @export
    * @enum {string}
    */
export enum ShowCoreRuntimeResponsePlatformVersionEnum {
    V1 = 'v1',
    V2 = 'v2'
}
