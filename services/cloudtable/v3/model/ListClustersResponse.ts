import { ClusterSummary } from './ClusterSummary';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ListClustersResponse extends SdkResponse {
    private 'total_count'?: number;
    public clusters?: Array<ClusterSummary>;
    private 'X-Request-Id'?: string;
    public constructor() { 
        super();
    }
    public withTotalCount(totalCount: number): ListClustersResponse {
        this['total_count'] = totalCount;
        return this;
    }
    public set totalCount(totalCount: number  | undefined) {
        this['total_count'] = totalCount;
    }
    public get totalCount(): number | undefined {
        return this['total_count'];
    }
    public withClusters(clusters: Array<ClusterSummary>): ListClustersResponse {
        this['clusters'] = clusters;
        return this;
    }
    public withXRequestId(xRequestId: string): ListClustersResponse {
        this['X-Request-Id'] = xRequestId;
        return this;
    }
    public set xRequestId(xRequestId: string  | undefined) {
        this['X-Request-Id'] = xRequestId;
    }
    public get xRequestId(): string | undefined {
        return this['X-Request-Id'];
    }
}