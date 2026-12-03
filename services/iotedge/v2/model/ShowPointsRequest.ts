

export class ShowPointsRequest {
    private 'edge_node_id'?: string;
    private 'ds_id'?: string;
    public limit?: number;
    public offset?: number;
    public constructor(edgeNodeId?: string, dsId?: string) { 
        this['edge_node_id'] = edgeNodeId;
        this['ds_id'] = dsId;
    }
    public withEdgeNodeId(edgeNodeId: string): ShowPointsRequest {
        this['edge_node_id'] = edgeNodeId;
        return this;
    }
    public set edgeNodeId(edgeNodeId: string  | undefined) {
        this['edge_node_id'] = edgeNodeId;
    }
    public get edgeNodeId(): string | undefined {
        return this['edge_node_id'];
    }
    public withDsId(dsId: string): ShowPointsRequest {
        this['ds_id'] = dsId;
        return this;
    }
    public set dsId(dsId: string  | undefined) {
        this['ds_id'] = dsId;
    }
    public get dsId(): string | undefined {
        return this['ds_id'];
    }
    public withLimit(limit: number): ShowPointsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ShowPointsRequest {
        this['offset'] = offset;
        return this;
    }
}