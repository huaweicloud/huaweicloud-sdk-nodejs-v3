import { CoreRunTagItemResp } from './CoreRunTagItemResp';


export class CoreRunAgentRuntimeBasic {
    public id?: string;
    public description?: string;
    public name?: string;
    private 'latest_version'?: string;
    private 'created_at'?: Date;
    private 'agent_gateway_id'?: string;
    private 'updated_at'?: Date;
    private 'workload_identity_urn'?: string;
    public tags?: Array<CoreRunTagItemResp>;
    public arch?: CoreRunAgentRuntimeBasicArchEnum | string;
    public status?: CoreRunAgentRuntimeBasicStatusEnum | string;
    private 'is_permission_check'?: boolean;
    private 'platform_version'?: CoreRunAgentRuntimeBasicPlatformVersionEnum | string;
    private 'enable_snapshot'?: boolean;
    public constructor() { 
    }
    public withId(id: string): CoreRunAgentRuntimeBasic {
        this['id'] = id;
        return this;
    }
    public withDescription(description: string): CoreRunAgentRuntimeBasic {
        this['description'] = description;
        return this;
    }
    public withName(name: string): CoreRunAgentRuntimeBasic {
        this['name'] = name;
        return this;
    }
    public withLatestVersion(latestVersion: string): CoreRunAgentRuntimeBasic {
        this['latest_version'] = latestVersion;
        return this;
    }
    public set latestVersion(latestVersion: string  | undefined) {
        this['latest_version'] = latestVersion;
    }
    public get latestVersion(): string | undefined {
        return this['latest_version'];
    }
    public withCreatedAt(createdAt: Date): CoreRunAgentRuntimeBasic {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withAgentGatewayId(agentGatewayId: string): CoreRunAgentRuntimeBasic {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withUpdatedAt(updatedAt: Date): CoreRunAgentRuntimeBasic {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withWorkloadIdentityUrn(workloadIdentityUrn: string): CoreRunAgentRuntimeBasic {
        this['workload_identity_urn'] = workloadIdentityUrn;
        return this;
    }
    public set workloadIdentityUrn(workloadIdentityUrn: string  | undefined) {
        this['workload_identity_urn'] = workloadIdentityUrn;
    }
    public get workloadIdentityUrn(): string | undefined {
        return this['workload_identity_urn'];
    }
    public withTags(tags: Array<CoreRunTagItemResp>): CoreRunAgentRuntimeBasic {
        this['tags'] = tags;
        return this;
    }
    public withArch(arch: CoreRunAgentRuntimeBasicArchEnum | string): CoreRunAgentRuntimeBasic {
        this['arch'] = arch;
        return this;
    }
    public withStatus(status: CoreRunAgentRuntimeBasicStatusEnum | string): CoreRunAgentRuntimeBasic {
        this['status'] = status;
        return this;
    }
    public withIsPermissionCheck(isPermissionCheck: boolean): CoreRunAgentRuntimeBasic {
        this['is_permission_check'] = isPermissionCheck;
        return this;
    }
    public set isPermissionCheck(isPermissionCheck: boolean  | undefined) {
        this['is_permission_check'] = isPermissionCheck;
    }
    public get isPermissionCheck(): boolean | undefined {
        return this['is_permission_check'];
    }
    public withPlatformVersion(platformVersion: CoreRunAgentRuntimeBasicPlatformVersionEnum | string): CoreRunAgentRuntimeBasic {
        this['platform_version'] = platformVersion;
        return this;
    }
    public set platformVersion(platformVersion: CoreRunAgentRuntimeBasicPlatformVersionEnum | string  | undefined) {
        this['platform_version'] = platformVersion;
    }
    public get platformVersion(): CoreRunAgentRuntimeBasicPlatformVersionEnum | string | undefined {
        return this['platform_version'];
    }
    public withEnableSnapshot(enableSnapshot: boolean): CoreRunAgentRuntimeBasic {
        this['enable_snapshot'] = enableSnapshot;
        return this;
    }
    public set enableSnapshot(enableSnapshot: boolean  | undefined) {
        this['enable_snapshot'] = enableSnapshot;
    }
    public get enableSnapshot(): boolean | undefined {
        return this['enable_snapshot'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreRunAgentRuntimeBasicArchEnum {
    ARM64 = 'arm64',
    X86_64 = 'x86_64'
}
/**
    * @export
    * @enum {string}
    */
export enum CoreRunAgentRuntimeBasicStatusEnum {
    READY = 'READY',
    DELETING = 'DELETING'
}
/**
    * @export
    * @enum {string}
    */
export enum CoreRunAgentRuntimeBasicPlatformVersionEnum {
    V1 = 'v1',
    V2 = 'v2'
}
