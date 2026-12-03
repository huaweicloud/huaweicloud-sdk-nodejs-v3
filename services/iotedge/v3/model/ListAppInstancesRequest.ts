

export class ListAppInstancesRequest {
    private 'cluster_id'?: string;
    public limit?: number;
    public offset?: number;
    public constructor(clusterId?: string) { 
        this['cluster_id'] = clusterId;
    }
    public withClusterId(clusterId: string): ListAppInstancesRequest {
        this['cluster_id'] = clusterId;
        return this;
    }
    public set clusterId(clusterId: string  | undefined) {
        this['cluster_id'] = clusterId;
    }
    public get clusterId(): string | undefined {
        return this['cluster_id'];
    }
    public withLimit(limit: number): ListAppInstancesRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListAppInstancesRequest {
        this['offset'] = offset;
        return this;
    }
}