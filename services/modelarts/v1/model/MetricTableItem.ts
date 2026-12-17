import { Allocated } from './Allocated';
import { Available } from './Available';
import { Capacity } from './Capacity';
import { ParentRemainingAvailable } from './ParentRemainingAvailable';
import { RemainingAvailable } from './RemainingAvailable';
import { WorkloadInfo } from './WorkloadInfo';


export class MetricTableItem {
    public allocated?: Allocated;
    public capacity?: Capacity;
    public available?: Available;
    public workload?: WorkloadInfo;
    public remainingAvailable?: RemainingAvailable;
    public parentRemainingAvailable?: ParentRemainingAvailable;
    public constructor() { 
    }
    public withAllocated(allocated: Allocated): MetricTableItem {
        this['allocated'] = allocated;
        return this;
    }
    public withCapacity(capacity: Capacity): MetricTableItem {
        this['capacity'] = capacity;
        return this;
    }
    public withAvailable(available: Available): MetricTableItem {
        this['available'] = available;
        return this;
    }
    public withWorkload(workload: WorkloadInfo): MetricTableItem {
        this['workload'] = workload;
        return this;
    }
    public withRemainingAvailable(remainingAvailable: RemainingAvailable): MetricTableItem {
        this['remainingAvailable'] = remainingAvailable;
        return this;
    }
    public withParentRemainingAvailable(parentRemainingAvailable: ParentRemainingAvailable): MetricTableItem {
        this['parentRemainingAvailable'] = parentRemainingAvailable;
        return this;
    }
}