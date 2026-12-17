

export class ShrinkClusterNodesRequestBody {
    private 'instance_type'?: ShrinkClusterNodesRequestBodyInstanceTypeEnum | string;
    private 'node_list'?: Array<string>;
    private 'target_node_list'?: Array<string>;
    private 'v_cluster_name'?: string;
    public constructor(instanceType?: string, nodeList?: Array<string>) { 
        this['instance_type'] = instanceType;
        this['node_list'] = nodeList;
    }
    public withInstanceType(instanceType: ShrinkClusterNodesRequestBodyInstanceTypeEnum | string): ShrinkClusterNodesRequestBody {
        this['instance_type'] = instanceType;
        return this;
    }
    public set instanceType(instanceType: ShrinkClusterNodesRequestBodyInstanceTypeEnum | string  | undefined) {
        this['instance_type'] = instanceType;
    }
    public get instanceType(): ShrinkClusterNodesRequestBodyInstanceTypeEnum | string | undefined {
        return this['instance_type'];
    }
    public withNodeList(nodeList: Array<string>): ShrinkClusterNodesRequestBody {
        this['node_list'] = nodeList;
        return this;
    }
    public set nodeList(nodeList: Array<string>  | undefined) {
        this['node_list'] = nodeList;
    }
    public get nodeList(): Array<string> | undefined {
        return this['node_list'];
    }
    public withTargetNodeList(targetNodeList: Array<string>): ShrinkClusterNodesRequestBody {
        this['target_node_list'] = targetNodeList;
        return this;
    }
    public set targetNodeList(targetNodeList: Array<string>  | undefined) {
        this['target_node_list'] = targetNodeList;
    }
    public get targetNodeList(): Array<string> | undefined {
        return this['target_node_list'];
    }
    public withVClusterName(vClusterName: string): ShrinkClusterNodesRequestBody {
        this['v_cluster_name'] = vClusterName;
        return this;
    }
    public set vClusterName(vClusterName: string  | undefined) {
        this['v_cluster_name'] = vClusterName;
    }
    public get vClusterName(): string | undefined {
        return this['v_cluster_name'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShrinkClusterNodesRequestBodyInstanceTypeEnum {
    FRONTEND = 'frontend',
    BACKEND = 'backend',
    REGIONSERVER = 'regionserver',
    SERVER = 'server'
}
