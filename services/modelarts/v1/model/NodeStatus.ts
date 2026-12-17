import { NodeDriverStatus } from './NodeDriverStatus';
import { NodeFault } from './NodeFault';
import { NodePluginCondition } from './NodePluginCondition';
import { NodeResource } from './NodeResource';
import { Osvo } from './Osvo';
import { Taint } from './Taint';
import { VolumeVO } from './VolumeVO';


export class NodeStatus {
    public phase?: string;
    public az?: string;
    public privateIp?: string;
    public privateIpV6?: string;
    public resources?: NodeResource;
    public availableResources?: NodeResource;
    public remainingResources?: NodeResource;
    public abnormalReason?: string;
    public workloadCount?: number;
    public workloadCountByBatch?: number;
    public workloadCountBySpod?: number;
    public fragmentCards?: string;
    public fragmentCardsByBatch?: string;
    public fragmentCardsBySpod?: string;
    public plugins?: Array<NodePluginCondition>;
    public driver?: NodeDriverStatus;
    public os?: Osvo;
    public taints?: Array<Taint>;
    public rootVolume?: VolumeVO;
    public dataVolumes?: Array<VolumeVO>;
    public unschedulable?: boolean;
    public faults?: Array<NodeFault>;
    public constructor(phase?: string, resources?: NodeResource, availableResources?: NodeResource) { 
        this['phase'] = phase;
        this['resources'] = resources;
        this['availableResources'] = availableResources;
    }
    public withPhase(phase: string): NodeStatus {
        this['phase'] = phase;
        return this;
    }
    public withAz(az: string): NodeStatus {
        this['az'] = az;
        return this;
    }
    public withPrivateIp(privateIp: string): NodeStatus {
        this['privateIp'] = privateIp;
        return this;
    }
    public withPrivateIpV6(privateIpV6: string): NodeStatus {
        this['privateIpV6'] = privateIpV6;
        return this;
    }
    public withResources(resources: NodeResource): NodeStatus {
        this['resources'] = resources;
        return this;
    }
    public withAvailableResources(availableResources: NodeResource): NodeStatus {
        this['availableResources'] = availableResources;
        return this;
    }
    public withRemainingResources(remainingResources: NodeResource): NodeStatus {
        this['remainingResources'] = remainingResources;
        return this;
    }
    public withAbnormalReason(abnormalReason: string): NodeStatus {
        this['abnormalReason'] = abnormalReason;
        return this;
    }
    public withWorkloadCount(workloadCount: number): NodeStatus {
        this['workloadCount'] = workloadCount;
        return this;
    }
    public withWorkloadCountByBatch(workloadCountByBatch: number): NodeStatus {
        this['workloadCountByBatch'] = workloadCountByBatch;
        return this;
    }
    public withWorkloadCountBySpod(workloadCountBySpod: number): NodeStatus {
        this['workloadCountBySpod'] = workloadCountBySpod;
        return this;
    }
    public withFragmentCards(fragmentCards: string): NodeStatus {
        this['fragmentCards'] = fragmentCards;
        return this;
    }
    public withFragmentCardsByBatch(fragmentCardsByBatch: string): NodeStatus {
        this['fragmentCardsByBatch'] = fragmentCardsByBatch;
        return this;
    }
    public withFragmentCardsBySpod(fragmentCardsBySpod: string): NodeStatus {
        this['fragmentCardsBySpod'] = fragmentCardsBySpod;
        return this;
    }
    public withPlugins(plugins: Array<NodePluginCondition>): NodeStatus {
        this['plugins'] = plugins;
        return this;
    }
    public withDriver(driver: NodeDriverStatus): NodeStatus {
        this['driver'] = driver;
        return this;
    }
    public withOs(os: Osvo): NodeStatus {
        this['os'] = os;
        return this;
    }
    public withTaints(taints: Array<Taint>): NodeStatus {
        this['taints'] = taints;
        return this;
    }
    public withRootVolume(rootVolume: VolumeVO): NodeStatus {
        this['rootVolume'] = rootVolume;
        return this;
    }
    public withDataVolumes(dataVolumes: Array<VolumeVO>): NodeStatus {
        this['dataVolumes'] = dataVolumes;
        return this;
    }
    public withUnschedulable(unschedulable: boolean): NodeStatus {
        this['unschedulable'] = unschedulable;
        return this;
    }
    public withFaults(faults: Array<NodeFault>): NodeStatus {
        this['faults'] = faults;
        return this;
    }
}