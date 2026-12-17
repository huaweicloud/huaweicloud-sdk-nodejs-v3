

export class DeploymentStatusCount {
    public status?: string;
    public count?: number;
    public constructor() { 
    }
    public withStatus(status: string): DeploymentStatusCount {
        this['status'] = status;
        return this;
    }
    public withCount(count: number): DeploymentStatusCount {
        this['count'] = count;
        return this;
    }
}