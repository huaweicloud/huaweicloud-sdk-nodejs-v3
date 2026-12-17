

export class ClusterInstanceDetail {
    private 'instance_name'?: string;
    private 'instance_ip'?: string;
    private 'instance_id'?: string;
    private 'instance_type'?: ClusterInstanceDetailInstanceTypeEnum | string;
    private 'is_master_node'?: boolean;
    private 'is_last_decommissed'?: boolean;
    private 'last_decommissed_status'?: string;
    public constructor(instanceName?: string, instanceIp?: string, instanceId?: string, instanceType?: string, isMasterNode?: boolean) { 
        this['instance_name'] = instanceName;
        this['instance_ip'] = instanceIp;
        this['instance_id'] = instanceId;
        this['instance_type'] = instanceType;
        this['is_master_node'] = isMasterNode;
    }
    public withInstanceName(instanceName: string): ClusterInstanceDetail {
        this['instance_name'] = instanceName;
        return this;
    }
    public set instanceName(instanceName: string  | undefined) {
        this['instance_name'] = instanceName;
    }
    public get instanceName(): string | undefined {
        return this['instance_name'];
    }
    public withInstanceIp(instanceIp: string): ClusterInstanceDetail {
        this['instance_ip'] = instanceIp;
        return this;
    }
    public set instanceIp(instanceIp: string  | undefined) {
        this['instance_ip'] = instanceIp;
    }
    public get instanceIp(): string | undefined {
        return this['instance_ip'];
    }
    public withInstanceId(instanceId: string): ClusterInstanceDetail {
        this['instance_id'] = instanceId;
        return this;
    }
    public set instanceId(instanceId: string  | undefined) {
        this['instance_id'] = instanceId;
    }
    public get instanceId(): string | undefined {
        return this['instance_id'];
    }
    public withInstanceType(instanceType: ClusterInstanceDetailInstanceTypeEnum | string): ClusterInstanceDetail {
        this['instance_type'] = instanceType;
        return this;
    }
    public set instanceType(instanceType: ClusterInstanceDetailInstanceTypeEnum | string  | undefined) {
        this['instance_type'] = instanceType;
    }
    public get instanceType(): ClusterInstanceDetailInstanceTypeEnum | string | undefined {
        return this['instance_type'];
    }
    public withIsMasterNode(isMasterNode: boolean): ClusterInstanceDetail {
        this['is_master_node'] = isMasterNode;
        return this;
    }
    public set isMasterNode(isMasterNode: boolean  | undefined) {
        this['is_master_node'] = isMasterNode;
    }
    public get isMasterNode(): boolean | undefined {
        return this['is_master_node'];
    }
    public withIsLastDecommissed(isLastDecommissed: boolean): ClusterInstanceDetail {
        this['is_last_decommissed'] = isLastDecommissed;
        return this;
    }
    public set isLastDecommissed(isLastDecommissed: boolean  | undefined) {
        this['is_last_decommissed'] = isLastDecommissed;
    }
    public get isLastDecommissed(): boolean | undefined {
        return this['is_last_decommissed'];
    }
    public withLastDecommissedStatus(lastDecommissedStatus: string): ClusterInstanceDetail {
        this['last_decommissed_status'] = lastDecommissedStatus;
        return this;
    }
    public set lastDecommissedStatus(lastDecommissedStatus: string  | undefined) {
        this['last_decommissed_status'] = lastDecommissedStatus;
    }
    public get lastDecommissedStatus(): string | undefined {
        return this['last_decommissed_status'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ClusterInstanceDetailInstanceTypeEnum {
    FRONTEND = 'frontend',
    BACKEND = 'backend',
    SERVER = 'server',
    ZOOKEEPER = 'zookeeper',
    REGIONSERVER = 'regionserver',
    HMASTER = 'hmaster'
}
