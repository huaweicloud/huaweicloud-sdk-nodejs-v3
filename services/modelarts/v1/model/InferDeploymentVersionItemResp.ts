

export class InferDeploymentVersionItemResp {
    private 'infer_name'?: string;
    public version?: string;
    private 'version_status'?: string;
    public description?: string;
    private 'create_at'?: number;
    private 'update_at'?: number;
    private 'deploy_type'?: string;
    public status?: string;
    private 'async_scheduling'?: boolean;
    private 'scheduler_order'?: string;
    public constructor() { 
    }
    public withInferName(inferName: string): InferDeploymentVersionItemResp {
        this['infer_name'] = inferName;
        return this;
    }
    public set inferName(inferName: string  | undefined) {
        this['infer_name'] = inferName;
    }
    public get inferName(): string | undefined {
        return this['infer_name'];
    }
    public withVersion(version: string): InferDeploymentVersionItemResp {
        this['version'] = version;
        return this;
    }
    public withVersionStatus(versionStatus: string): InferDeploymentVersionItemResp {
        this['version_status'] = versionStatus;
        return this;
    }
    public set versionStatus(versionStatus: string  | undefined) {
        this['version_status'] = versionStatus;
    }
    public get versionStatus(): string | undefined {
        return this['version_status'];
    }
    public withDescription(description: string): InferDeploymentVersionItemResp {
        this['description'] = description;
        return this;
    }
    public withCreateAt(createAt: number): InferDeploymentVersionItemResp {
        this['create_at'] = createAt;
        return this;
    }
    public set createAt(createAt: number  | undefined) {
        this['create_at'] = createAt;
    }
    public get createAt(): number | undefined {
        return this['create_at'];
    }
    public withUpdateAt(updateAt: number): InferDeploymentVersionItemResp {
        this['update_at'] = updateAt;
        return this;
    }
    public set updateAt(updateAt: number  | undefined) {
        this['update_at'] = updateAt;
    }
    public get updateAt(): number | undefined {
        return this['update_at'];
    }
    public withDeployType(deployType: string): InferDeploymentVersionItemResp {
        this['deploy_type'] = deployType;
        return this;
    }
    public set deployType(deployType: string  | undefined) {
        this['deploy_type'] = deployType;
    }
    public get deployType(): string | undefined {
        return this['deploy_type'];
    }
    public withStatus(status: string): InferDeploymentVersionItemResp {
        this['status'] = status;
        return this;
    }
    public withAsyncScheduling(asyncScheduling: boolean): InferDeploymentVersionItemResp {
        this['async_scheduling'] = asyncScheduling;
        return this;
    }
    public set asyncScheduling(asyncScheduling: boolean  | undefined) {
        this['async_scheduling'] = asyncScheduling;
    }
    public get asyncScheduling(): boolean | undefined {
        return this['async_scheduling'];
    }
    public withSchedulerOrder(schedulerOrder: string): InferDeploymentVersionItemResp {
        this['scheduler_order'] = schedulerOrder;
        return this;
    }
    public set schedulerOrder(schedulerOrder: string  | undefined) {
        this['scheduler_order'] = schedulerOrder;
    }
    public get schedulerOrder(): string | undefined {
        return this['scheduler_order'];
    }
}