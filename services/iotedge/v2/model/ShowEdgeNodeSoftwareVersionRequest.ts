

export class ShowEdgeNodeSoftwareVersionRequest {
    private 'edge_node_id'?: string;
    public limit?: number;
    public offset?: number;
    public constructor(edgeNodeId?: string) { 
        this['edge_node_id'] = edgeNodeId;
    }
    public withEdgeNodeId(edgeNodeId: string): ShowEdgeNodeSoftwareVersionRequest {
        this['edge_node_id'] = edgeNodeId;
        return this;
    }
    public set edgeNodeId(edgeNodeId: string  | undefined) {
        this['edge_node_id'] = edgeNodeId;
    }
    public get edgeNodeId(): string | undefined {
        return this['edge_node_id'];
    }
    public withLimit(limit: number): ShowEdgeNodeSoftwareVersionRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ShowEdgeNodeSoftwareVersionRequest {
        this['offset'] = offset;
        return this;
    }
}