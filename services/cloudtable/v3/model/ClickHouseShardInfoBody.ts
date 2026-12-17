

export class ClickHouseShardInfoBody {
    private 'first_node_ip'?: string;
    private 'first_node_name'?: string;
    private 'first_node_id'?: string;
    private 'second_node_ip'?: string;
    private 'second_node_name'?: string;
    private 'second_node_id'?: string;
    private 'last_decommissed_status'?: string;
    private 'is_last_decommissed'?: boolean;
    private 'is_target_node'?: boolean;
    public constructor(firstNodeIp?: string, firstNodeName?: string, firstNodeId?: string) { 
        this['first_node_ip'] = firstNodeIp;
        this['first_node_name'] = firstNodeName;
        this['first_node_id'] = firstNodeId;
    }
    public withFirstNodeIp(firstNodeIp: string): ClickHouseShardInfoBody {
        this['first_node_ip'] = firstNodeIp;
        return this;
    }
    public set firstNodeIp(firstNodeIp: string  | undefined) {
        this['first_node_ip'] = firstNodeIp;
    }
    public get firstNodeIp(): string | undefined {
        return this['first_node_ip'];
    }
    public withFirstNodeName(firstNodeName: string): ClickHouseShardInfoBody {
        this['first_node_name'] = firstNodeName;
        return this;
    }
    public set firstNodeName(firstNodeName: string  | undefined) {
        this['first_node_name'] = firstNodeName;
    }
    public get firstNodeName(): string | undefined {
        return this['first_node_name'];
    }
    public withFirstNodeId(firstNodeId: string): ClickHouseShardInfoBody {
        this['first_node_id'] = firstNodeId;
        return this;
    }
    public set firstNodeId(firstNodeId: string  | undefined) {
        this['first_node_id'] = firstNodeId;
    }
    public get firstNodeId(): string | undefined {
        return this['first_node_id'];
    }
    public withSecondNodeIp(secondNodeIp: string): ClickHouseShardInfoBody {
        this['second_node_ip'] = secondNodeIp;
        return this;
    }
    public set secondNodeIp(secondNodeIp: string  | undefined) {
        this['second_node_ip'] = secondNodeIp;
    }
    public get secondNodeIp(): string | undefined {
        return this['second_node_ip'];
    }
    public withSecondNodeName(secondNodeName: string): ClickHouseShardInfoBody {
        this['second_node_name'] = secondNodeName;
        return this;
    }
    public set secondNodeName(secondNodeName: string  | undefined) {
        this['second_node_name'] = secondNodeName;
    }
    public get secondNodeName(): string | undefined {
        return this['second_node_name'];
    }
    public withSecondNodeId(secondNodeId: string): ClickHouseShardInfoBody {
        this['second_node_id'] = secondNodeId;
        return this;
    }
    public set secondNodeId(secondNodeId: string  | undefined) {
        this['second_node_id'] = secondNodeId;
    }
    public get secondNodeId(): string | undefined {
        return this['second_node_id'];
    }
    public withLastDecommissedStatus(lastDecommissedStatus: string): ClickHouseShardInfoBody {
        this['last_decommissed_status'] = lastDecommissedStatus;
        return this;
    }
    public set lastDecommissedStatus(lastDecommissedStatus: string  | undefined) {
        this['last_decommissed_status'] = lastDecommissedStatus;
    }
    public get lastDecommissedStatus(): string | undefined {
        return this['last_decommissed_status'];
    }
    public withIsLastDecommissed(isLastDecommissed: boolean): ClickHouseShardInfoBody {
        this['is_last_decommissed'] = isLastDecommissed;
        return this;
    }
    public set isLastDecommissed(isLastDecommissed: boolean  | undefined) {
        this['is_last_decommissed'] = isLastDecommissed;
    }
    public get isLastDecommissed(): boolean | undefined {
        return this['is_last_decommissed'];
    }
    public withIsTargetNode(isTargetNode: boolean): ClickHouseShardInfoBody {
        this['is_target_node'] = isTargetNode;
        return this;
    }
    public set isTargetNode(isTargetNode: boolean  | undefined) {
        this['is_target_node'] = isTargetNode;
    }
    public get isTargetNode(): boolean | undefined {
        return this['is_target_node'];
    }
}