import { NodePoolCondition } from './NodePoolCondition';
import { ScaleGroupStatus } from './ScaleGroupStatus';


export class NodePoolStatus {
    public currentNode?: number;
    public creatingNode?: number;
    public deletingNode?: number;
    public activeNode?: number;
    public repairingNode?: number;
    public repairFailedNode?: number;
    public configurationSyncedNodeCount?: number;
    public postPaidNodeCount?: number;
    public prePaidNodeCount?: number;
    public phase?: NodePoolStatusPhaseEnum | string;
    public jobId?: string;
    public conditions?: Array<NodePoolCondition>;
    public scaleGroupStatuses?: Array<ScaleGroupStatus>;
    public constructor() { 
    }
    public withCurrentNode(currentNode: number): NodePoolStatus {
        this['currentNode'] = currentNode;
        return this;
    }
    public withCreatingNode(creatingNode: number): NodePoolStatus {
        this['creatingNode'] = creatingNode;
        return this;
    }
    public withDeletingNode(deletingNode: number): NodePoolStatus {
        this['deletingNode'] = deletingNode;
        return this;
    }
    public withActiveNode(activeNode: number): NodePoolStatus {
        this['activeNode'] = activeNode;
        return this;
    }
    public withRepairingNode(repairingNode: number): NodePoolStatus {
        this['repairingNode'] = repairingNode;
        return this;
    }
    public withRepairFailedNode(repairFailedNode: number): NodePoolStatus {
        this['repairFailedNode'] = repairFailedNode;
        return this;
    }
    public withConfigurationSyncedNodeCount(configurationSyncedNodeCount: number): NodePoolStatus {
        this['configurationSyncedNodeCount'] = configurationSyncedNodeCount;
        return this;
    }
    public withPostPaidNodeCount(postPaidNodeCount: number): NodePoolStatus {
        this['postPaidNodeCount'] = postPaidNodeCount;
        return this;
    }
    public withPrePaidNodeCount(prePaidNodeCount: number): NodePoolStatus {
        this['prePaidNodeCount'] = prePaidNodeCount;
        return this;
    }
    public withPhase(phase: NodePoolStatusPhaseEnum | string): NodePoolStatus {
        this['phase'] = phase;
        return this;
    }
    public withJobId(jobId: string): NodePoolStatus {
        this['jobId'] = jobId;
        return this;
    }
    public withConditions(conditions: Array<NodePoolCondition>): NodePoolStatus {
        this['conditions'] = conditions;
        return this;
    }
    public withScaleGroupStatuses(scaleGroupStatuses: Array<ScaleGroupStatus>): NodePoolStatus {
        this['scaleGroupStatuses'] = scaleGroupStatuses;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum NodePoolStatusPhaseEnum {
    SYNCHRONIZING = 'Synchronizing',
    SYNCHRONIZED = 'Synchronized',
    SOLDOUT = 'SoldOut',
    DELETING = 'Deleting',
    ERROR = 'Error'
}
