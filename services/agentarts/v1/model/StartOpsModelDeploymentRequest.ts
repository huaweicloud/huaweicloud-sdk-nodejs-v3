

export class StartOpsModelDeploymentRequest {
    private 'deployment_id'?: string;
    public constructor(deploymentId?: string) { 
        this['deployment_id'] = deploymentId;
    }
    public withDeploymentId(deploymentId: string): StartOpsModelDeploymentRequest {
        this['deployment_id'] = deploymentId;
        return this;
    }
    public set deploymentId(deploymentId: string  | undefined) {
        this['deployment_id'] = deploymentId;
    }
    public get deploymentId(): string | undefined {
        return this['deployment_id'];
    }
}