import { ResourceSummary } from './ResourceSummary';


export class ResourceUsageDetail {
    private 'deployment_name'?: string;
    private 'deployment_id'?: string;
    private 'pool_id'?: string;
    private 'pool_name'?: string;
    public status?: string;
    public resources?: ResourceSummary;
    public constructor() { 
    }
    public withDeploymentName(deploymentName: string): ResourceUsageDetail {
        this['deployment_name'] = deploymentName;
        return this;
    }
    public set deploymentName(deploymentName: string  | undefined) {
        this['deployment_name'] = deploymentName;
    }
    public get deploymentName(): string | undefined {
        return this['deployment_name'];
    }
    public withDeploymentId(deploymentId: string): ResourceUsageDetail {
        this['deployment_id'] = deploymentId;
        return this;
    }
    public set deploymentId(deploymentId: string  | undefined) {
        this['deployment_id'] = deploymentId;
    }
    public get deploymentId(): string | undefined {
        return this['deployment_id'];
    }
    public withPoolId(poolId: string): ResourceUsageDetail {
        this['pool_id'] = poolId;
        return this;
    }
    public set poolId(poolId: string  | undefined) {
        this['pool_id'] = poolId;
    }
    public get poolId(): string | undefined {
        return this['pool_id'];
    }
    public withPoolName(poolName: string): ResourceUsageDetail {
        this['pool_name'] = poolName;
        return this;
    }
    public set poolName(poolName: string  | undefined) {
        this['pool_name'] = poolName;
    }
    public get poolName(): string | undefined {
        return this['pool_name'];
    }
    public withStatus(status: string): ResourceUsageDetail {
        this['status'] = status;
        return this;
    }
    public withResources(resources: ResourceSummary): ResourceUsageDetail {
        this['resources'] = resources;
        return this;
    }
}