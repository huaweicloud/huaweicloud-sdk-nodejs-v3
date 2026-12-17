import { ClickHouseShardInfoBody } from './ClickHouseShardInfoBody';


export class ClickHouseNodeInfoBody {
    private 'v_cluster_name'?: string;
    private 'node_list'?: Array<ClickHouseShardInfoBody>;
    public constructor(vClusterName?: string, nodeList?: Array<ClickHouseShardInfoBody>) { 
        this['v_cluster_name'] = vClusterName;
        this['node_list'] = nodeList;
    }
    public withVClusterName(vClusterName: string): ClickHouseNodeInfoBody {
        this['v_cluster_name'] = vClusterName;
        return this;
    }
    public set vClusterName(vClusterName: string  | undefined) {
        this['v_cluster_name'] = vClusterName;
    }
    public get vClusterName(): string | undefined {
        return this['v_cluster_name'];
    }
    public withNodeList(nodeList: Array<ClickHouseShardInfoBody>): ClickHouseNodeInfoBody {
        this['node_list'] = nodeList;
        return this;
    }
    public set nodeList(nodeList: Array<ClickHouseShardInfoBody>  | undefined) {
        this['node_list'] = nodeList;
    }
    public get nodeList(): Array<ClickHouseShardInfoBody> | undefined {
        return this['node_list'];
    }
}