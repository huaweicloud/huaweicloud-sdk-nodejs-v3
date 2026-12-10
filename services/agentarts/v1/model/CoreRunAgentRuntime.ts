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
