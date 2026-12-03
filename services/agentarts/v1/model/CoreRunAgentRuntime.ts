import { CoreRunAgentRuntimeBasic } from './CoreRunAgentRuntimeBasic';
import { CoreRunRuntimeVersion } from './CoreRunRuntimeVersion';
import { CoreRunTagItemResp } from './CoreRunTagItemResp';


export class CoreRunAgentRuntime {
    public id?: string;
    public description?: string;
    public name?: string;
    private 'latest_version'?: string;
    private 'created_at'?: Date;
    private 'agent_gateway_id'?: string;
    private 'updated_at'?: Date;
    private 'workload_identity_urn'?: string;
    public tags?: Array<CoreRunTagItemResp>;
    public arch?: CoreRunAgentRuntimeArchEnum | string;
    public status?: CoreRunAgentRuntimeStatusEnum | string;
    private 'is_permission_check'?: boolean;
    private 'platform_version'?: CoreRunAgentRuntimePlatformVersionEnum | string;
    private 'enable_snapshot'?: boolean;
    private 'version_detail'?: CoreRunRuntimeVersion;
    public constructor() { 
    }
    public withId(id: string): CoreRunAgentRuntime {
        this['id'] = id;
        return this;
    }
    public withDescription(description: string): CoreRunAgentRuntime {
        this['description'] = description;
        return this;
    }
    public withName(name: string): CoreRunAgentRuntime {
        this['name'] = name;
        return this;
    }
    public withLatestVersion(latestVersion: string): CoreRunAgentRuntime {
        this['latest_version'] = latestVersion;
        return this;
    }
    public set latestVersion(latestVersion: string  | undefined) {
        this['latest_version'] = latestVersion;
    }
    public get latestVersion(): string | undefined {
        return this['latest_version'];
    }
    public withCreatedAt(createdAt: Date): CoreRunAgentRuntime {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withAgentGatewayId(agentGatewayId: string): CoreRunAgentRuntime {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withUpdatedAt(updatedAt: Date): CoreRunAgentRuntime {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withWorkloadIdentityUrn(workloadIdentityUrn: string): CoreRunAgentRuntime {
        this['workload_identity_urn'] = workloadIdentityUrn;
        return this;
    }
    public set workloadIdentityUrn(workloadIdentityUrn: string  | undefined) {
        this['workload_identity_urn'] = workloadIdentityUrn;
    }
    public get workloadIdentityUrn(): string | undefined {
        return this['workload_identity_urn'];
    }
    public withTags(tags: Array<CoreRunTagItemResp>): CoreRunAgentRuntime {
        this['tags'] = tags;
        return this;
    }
    public withArch(arch: CoreRunAgentRuntimeArchEnum | string): CoreRunAgentRuntime {
        this['arch'] = arch;
        return this;
    }
    public withStatus(status: CoreRunAgentRuntimeStatusEnum | string): CoreRunAgentRuntime {
        this['status'] = status;
        return this;
    }
    public withIsPermissionCheck(isPermissionCheck: boolean): CoreRunAgentRuntime {
        this['is_permission_check'] = isPermissionCheck;
        return this;
    }
    public set isPermissionCheck(isPermissionCheck: boolean  | undefined) {
        this['is_permission_check'] = isPermissionCheck;
    }
    public get isPermissionCheck(): boolean | undefined {
        return this['is_permission_check'];
    }
    public withPlatformVersion(platformVersion: CoreRunAgentRuntimePlatformVersionEnum | string): CoreRunAgentRuntime {
        this['platform_version'] = platformVersion;
        return this;
    }
    public set platformVersion(platformVersion: CoreRunAgentRuntimePlatformVersionEnum | string  | undefined) {
        this['platform_version'] = platformVersion;
    }
    public get platformVersion(): CoreRunAgentRuntimePlatformVersionEnum | string | undefined {
        return this['platform_version'];
    }
    public withEnableSnapshot(enableSnapshot: boolean): CoreRunAgentRuntime {
        this['enable_snapshot'] = enableSnapshot;
        return this;
    }
    public set enableSnapshot(enableSnapshot: boolean  | undefined) {
        this['enable_snapshot'] = enableSnapshot;
    }
    public get enableSnapshot(): boolean | undefined {
        return this['enable_snapshot'];
    }
    public withVersionDetail(versionDetail: CoreRunRuntimeVersion): CoreRunAgentRuntime {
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
export enum CoreRunAgentRuntimeArchEnum {
    ARM64 = 'arm64',
    X86_64 = 'x86_64'
}
/**
    * @export
    * @enum {string}
    */
export enum CoreRunAgentRuntimeStatusEnum {
    READY = 'READY',
    DELETING = 'DELETING'
}
/**
    * @export
    * @enum {string}
    */
export enum CoreRunAgentRuntimePlatformVersionEnum {
    V1 = 'v1',
    V2 = 'v2'
}
