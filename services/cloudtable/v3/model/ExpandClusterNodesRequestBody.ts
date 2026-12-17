

export class ExpandClusterNodesRequestBody {
    private 'instance_type'?: ExpandClusterNodesRequestBodyInstanceTypeEnum | string;
    private 'node_num'?: number;
    public constructor(instanceType?: string, nodeNum?: number) { 
        this['instance_type'] = instanceType;
        this['node_num'] = nodeNum;
    }
    public withInstanceType(instanceType: ExpandClusterNodesRequestBodyInstanceTypeEnum | string): ExpandClusterNodesRequestBody {
        this['instance_type'] = instanceType;
        return this;
    }
    public set instanceType(instanceType: ExpandClusterNodesRequestBodyInstanceTypeEnum | string  | undefined) {
        this['instance_type'] = instanceType;
    }
    public get instanceType(): ExpandClusterNodesRequestBodyInstanceTypeEnum | string | undefined {
        return this['instance_type'];
    }
    public withNodeNum(nodeNum: number): ExpandClusterNodesRequestBody {
        this['node_num'] = nodeNum;
        return this;
    }
    public set nodeNum(nodeNum: number  | undefined) {
        this['node_num'] = nodeNum;
    }
    public get nodeNum(): number | undefined {
        return this['node_num'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ExpandClusterNodesRequestBodyInstanceTypeEnum {
    FRONTEND = 'frontend',
    BACKEND = 'backend',
    REGIONSERVER = 'regionserver',
    HMASTER = 'hmaster',
    SERVER = 'server',
    ZOOKEEPER = 'zookeeper'
}
