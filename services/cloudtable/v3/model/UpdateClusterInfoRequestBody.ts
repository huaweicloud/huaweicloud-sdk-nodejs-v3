

export class UpdateClusterInfoRequestBody {
    private 'sg_id_list'?: Array<string>;
    private 'cluster_alias'?: string;
    public constructor() { 
    }
    public withSgIdList(sgIdList: Array<string>): UpdateClusterInfoRequestBody {
        this['sg_id_list'] = sgIdList;
        return this;
    }
    public set sgIdList(sgIdList: Array<string>  | undefined) {
        this['sg_id_list'] = sgIdList;
    }
    public get sgIdList(): Array<string> | undefined {
        return this['sg_id_list'];
    }
    public withClusterAlias(clusterAlias: string): UpdateClusterInfoRequestBody {
        this['cluster_alias'] = clusterAlias;
        return this;
    }
    public set clusterAlias(clusterAlias: string  | undefined) {
        this['cluster_alias'] = clusterAlias;
    }
    public get clusterAlias(): string | undefined {
        return this['cluster_alias'];
    }
}